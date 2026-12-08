# frozen_string_literal: true

class CreatePendingUploads < ActiveRecord::Migration[8.1]
  def change
    create_table :pending_uploads do |t|
      t.references :user, null: false, foreign_key: true
      t.datetime :expires_at, null: false

      t.timestamps
    end

    add_index :pending_uploads, :expires_at
  end
end
