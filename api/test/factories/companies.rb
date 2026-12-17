# frozen_string_literal: true

FactoryBot.define do
  factory :company do
    name { Faker::TvShows::SiliconValley.company }
    website_url { "http://#{name.gsub(/\s+/, '').downcase}.com" }
  end
end
