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
}
