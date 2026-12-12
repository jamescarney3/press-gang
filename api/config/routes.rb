# frozen_string_literal: true

Rails.application.routes.draw do
  resource :session
  resources :passwords, param: :token
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get 'up' => 'rails/health#show', as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  root 'application#root'

  namespace :api, defaults: { format: :json } do
    namespace :v1 do
      resource :session, only: %i[create destroy show]
      resources :uploads, only: %i[create]
      resources :job_applications, only: %i[index show create update]
      resources :companies, only: %i[index update] do
        get :logo, on: :member
      end
      resources :comments, only: %i[index create destroy]
      resources :questions, only: %i[index create destroy]
      resources :recruiters, only: %i[index create update show] do
        get :avatar, on: :member
      end
    end
  end
end
