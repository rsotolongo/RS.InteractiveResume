variable "project_id" {
  description = "Google Cloud project that hosts the application (the one prepared by bootstrap/, shared with the other applications)."
  type        = string
}

variable "region" {
  description = "Region of the Cloud Run service. Tier 1 regions (us-central1, us-east1, europe-west1, ...) are the cheapest."
  type        = string
  default     = "us-central1"
}

variable "name" {
  description = "Prefix of every resource of this application. Must match name of the bootstrap stack."
  type        = string
  default     = "interactive-resume"
}

variable "image" {
  description = "Container image of the web server, pinned by digest (pushed by deploy.sh)."
  type        = string
}

variable "max_instances" {
  description = "Upper bound of instances, which caps the cost of a traffic spike."
  type        = number
  default     = 3
}

variable "memory" {
  description = "Memory of the instance."
  type        = string
  default     = "256Mi"
}

variable "request_timeout_seconds" {
  description = "Request timeout, which also bounds the proxied API calls."
  type        = number
  default     = 60
}
