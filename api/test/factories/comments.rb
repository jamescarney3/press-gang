# frozen_string_literal: true

FactoryBot.define do
  factory :comment do
    association :user
    association :commentable, factory: :job_application
    text { Faker::Games::WarhammerFantasy.quote }
  end
end
