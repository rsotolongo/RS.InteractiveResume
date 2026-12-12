variable "project_id" {
  description = "Existing Google Cloud project shared with the other applications (the one named resume), linked to a billing account."
  type        = string
}

variable "region" {
  description = "Region of the state bucket, the image repository and the Cloud Run service. Use the same one in the main stack."
  type        = string
  default     = "us-central1"
}

variable "name" {
  description = "Prefix of every resource of this application. Must match name of the main stack. Keep it unique per application in the project."
  type        = string
  default     = "interactive-resume"
}

variable "github_repository_id" {
  description = "Numeric id of the repository allowed to deploy: gh api repos/<owner>/<repo> --jq .id"
  type        = string
}

variable "github_repository" {
  description = "Repository allowed to deploy, as owner/name. Only used to print the gh commands."
  type        = string
}

variable "github_branch" {
  description = "Only workflows running on this branch can impersonate the deploy service account."
  type        = string
  default     = "main"
}

variable "billing_account_id" {
  description = "Optional billing account (XXXXXX-XXXXXX-XXXXXX) for a monthly budget alert; billing admins get the emails."
  type        = string
  default     = ""
}

variable "budget_limit_usd" {
  description = "Monthly budget of the optional cost alert (alerts at 50%, 80% and 100%)."
  type        = number
  default     = 5
}
