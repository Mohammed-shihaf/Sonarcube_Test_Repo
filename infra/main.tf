resource "aws_security_group" "app_sg" {
  name = "app-sg-open-ssh-rdp"
  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
  ingress {
    from_port   = 3389
    to_port     = 3389
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_ebs_volume" "app_data" {
  availability_zone = "us-east-1a"
  size              = 50
  encrypted         = false
}

resource "aws_db_instance" "app_db" {
  allocated_storage   = 20
  engine              = "postgres"
  storage_encrypted   = false
  publicly_accessible = true
  username            = "admin"
  password            = "FAKE_TF_DB_PASSWORD_000"
}

resource "aws_s3_bucket" "public_assets" {
  bucket = "task3-public-bucket-fail"
  acl    = "public-read"
}

resource "aws_s3_bucket" "public_logs" {
  bucket = "task3-public-logs-fail"
  acl    = "public-read-write"
}
