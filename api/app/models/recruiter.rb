# frozen_string_literal: true

class Recruiter < ApplicationRecord
  include ImageAttachable

  has_many :comments
  has_many :job_applications
  image_attachment :avatar

  normalizes :email_address, with: ->(e) { e.strip.downcase }

  def avatar_url
    return unless avatar.attached?

    "#{Rails.application.config.x.api_url}/api/v1/recruiters/#{id}/avatar"
  end
end
