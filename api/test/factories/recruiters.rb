# frozen_string_literal: true

SEED_RECRUITER_NAMES = [
  { first_name: 'Alice', last_name: 'Workhouse' },
  { first_name: 'Bob', last_name: 'Jobson' },
  { first_name: 'Chris', last_name: 'Conscriptor' }
].freeze

FactoryBot.define do
  factory :recruiter do
    transient do
      sequence(:names) { |n| SEED_RECRUITER_NAMES[n - 1] }
    end

    first_name { names&.fetch(:first_name) || Faker::Name.first_name_men }
    last_name { names&.fetch(:last_name) || Faker::Name.last_name }

    phone_number { '1-234-567-8900' }

    after(:build) do |recruiter|
      initialized_name = "#{recruiter.first_name.first}#{recruiter.last_name}"
      recruiter.email_address ||= "#{initialized_name}@corvee.com"
      recruiter.linked_in_url ||= "https://linkedin.example.com/in/#{initialized_name}"
    end
  end
end
