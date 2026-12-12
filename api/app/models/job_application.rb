# frozen_string_literal: true

class JobApplication < ApplicationRecord
  include Commentable

  enum :status, %i[applied rejected stale in_progress offered declined], prefix: true

  belongs_to :user
  belongs_to :company
  belongs_to :recruiter, optional: true
  has_many :questions

  accepts_nested_attributes_for :company

  default_scope { order(created_at: :desc) }

  def applied_date
    created_at.strftime('%F')
  end
end
