output "enabled_apis" {
  description = "APIs enabled for this deployment"
  value       = module.apis.enabled_apis
}

output "service_uris" {
  description = "URIs for the individual services"
  value = {
    app    = module.app.uri
    tokens = module.tokens.uri

  }
}

output "secret_configuration" {
  description = "Google Cloud Console URL to configure secret values"
  value       = "https://console.cloud.google.com/security/secret-manager/secrets?project=${data.google_project.project.project_id}"
}

output "oauth_redirect_uri" {
  description = "OAuth 2.0 redirect_uri values to register with Veracross"
  value = [
    "${module.app.uri}/api/auth/callback/veracross",
    "${module.app.uri}/api/auth/delegate/redirect"
  ]
}

output "authorize_url" {
  description = "URL to authorize delegated service account Data API access"
  value       = "${module.app.uri}/api/auth/delegate/authorize"
}

locals {
  domain_parts = split(".", var.domain_name)

  # Takes everything except the last 2 parts ("groton" and "org")
  subdomain = length(local.domain_parts) > 2 ? join(".", slice(local.domain_parts, 0, length(local.domain_parts) - 2)) : ""
}

output "cname_configuration" {
  value = module.app.uri == "https://${var.domain_name}" ? {
    name = local.subdomain
    type = "CNAME"
    data = "ghs.googlehosted.com."
  } : null
}
