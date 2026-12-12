output "service_url" {
  description = "Public URL of the application."
  value       = google_cloud_run_v2_service.web.uri
}
