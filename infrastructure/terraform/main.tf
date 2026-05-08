terraform { required_version = ">= 1.5.0" required_providers { aws = { source = "hashicorp/aws" version = "~> 5.0" } } }
provider "aws" { region = var.aws_region }
module "vpc" { source = "./modules/vpc" name = "week12-${var.environment}" vpc_cidr = var.vpc_cidr }
module "eks" { source = "./modules/eks" cluster_name = "week12-${var.environment}" }
module "rds" { source = "./modules/rds" db_name = "ecommerce" }
