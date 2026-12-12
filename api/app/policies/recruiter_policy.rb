# frozen_string_literal: true

class RecruiterPolicy < ApplicationPolicy
  def create?
    true
  end

  def update?
    true
  end

  def show?
    true
  end

  def index_scope
    record
  end

  def avatar?
    true
  end
end
