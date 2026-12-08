# frozen_string_literal: true

class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy
  has_many :job_applications, dependent: :destroy
  has_many :comments, dependent: :destroy
  has_many :questions
  has_many :pending_uploads, dependent: :destroy

  normalizes :email_address, with: ->(e) { e.strip.downcase }
end
