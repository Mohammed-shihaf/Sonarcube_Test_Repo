resource "aws_security_group" "app_sg" {
  name = "app-sg-partial"
  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_ebs_volume" "app_data" {
  availability_zone = "us-east-1a"
  size              = 20
  encrypted         = false
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "task3-partial-artifacts"
  acl    = "private"
}
