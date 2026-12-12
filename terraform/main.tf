locals {
  # Created by bootstrap/, so the deploy identity only needs to act as it, never to manage service accounts.
  runtime_service_account = "${var.name}@${var.project_id}.iam.gserviceaccount.com"

  # The web server proxies the same-origin API routes to these services. .env.production already lists them, so it
  # stays the single source; only the origin is kept because the values of some end in a path.
  proxied_apis = [
    "CONTENT_API_BASE_URL",
    "PROFILE_API_BASE_URL",
    "REPOSITORIES_API_BASE_URL",
    "SKILLS_CATALOG_BASE_URL",
    "EXPERIENCE_COMPARER_API_BASE_URL",
    "SKILLS_SUMMARIZER_API_BASE_URL",
  ]

  production_env = {
    for line in split("\n", file("${path.module}/../.env.production")) :
    regex("^([A-Z_]+)=", line)[0] => regex("^[A-Z_]+=(https://[^/\\s]+)", line)[0]
    if can(regex("^[A-Z_]+=https://", line))
  }

  upstreams = { for key in local.proxied_apis : key => local.production_env[key] }
}

resource "google_cloud_run_v2_service" "web" {
  name                = var.name
  location            = var.region
  ingress             = "INGRESS_TRAFFIC_ALL"
  deletion_protection = false

  template {
    service_account                  = local.runtime_service_account
    timeout                          = "${var.request_timeout_seconds}s"
    max_instance_request_concurrency = 80

    scaling {
      min_instance_count = 0
      max_instance_count = var.max_instances
    }

    containers {
      image = var.image

      ports {
        container_port = 8080
      }

      resources {
        limits = {
          cpu    = "1"
          memory = var.memory
        }
        cpu_idle          = true
        startup_cpu_boost = true
      }

      dynamic "env" {
        for_each = local.upstreams

        content {
          name  = env.key
          value = env.value
        }
      }

      startup_probe {
        http_get {
          path = "/health/live"
          port = 8080
        }
        period_seconds    = 2
        failure_threshold = 10
      }
    }
  }
}

resource "google_cloud_run_v2_service_iam_member" "public" {
  name     = google_cloud_run_v2_service.web.name
  location = google_cloud_run_v2_service.web.location
  role     = "roles/run.invoker"
  member   = "allUsers"
}
