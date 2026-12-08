# frozen_string_literal: true

class Company < ApplicationRecord
  include ImageAttachable

  has_many :job_applications
  image_attachment :logo

  def logo_url
    return unless logo.attached?

    "#{Rails.application.config.x.api_url}/api/v1/companies/#{id}/logo"
  end
end
