resource "aws_security_group" "app_sg" {
  name = "app-sg-secure"
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/8"]
  }
}

resource "aws_ebs_volume" "app_data" {
  availability_zone = "us-east-1a"
  size              = 20
  encrypted         = true
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "task3-private-artifacts-clean"
  acl    = "private"
  logging {
    target_bucket = "task3-audit-logs-bucket"
    target_prefix = "logs/"
  }
}

resource "aws_s3_bucket_policy" "app_bucket_https_only" {
  bucket = aws_s3_bucket.app_bucket.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Deny"
      Principal = "*"
      Action    = "s3:*"
      Resource  = ["${aws_s3_bucket.app_bucket.arn}", "${aws_s3_bucket.app_bucket.arn}/*"]
      Condition = { Bool = { "aws:SecureTransport" = "false" } }
    }]
  })
}
