# frozen_string_literal: true

class ChuckyaMigrateUserModernSkin < ActiveRecord::Migration[8.1]
  # Dummy classes, to make migration possible across version changes
  class User < ApplicationRecord; end

  def up
    User.where.not(settings: nil).find_each do |user|
      settings = JSON.parse(user.attributes_before_type_cast['settings'])
      next if settings.nil? || settings['skin'].blank? || %w(modern tweaked).exclude?(settings['skin'])

      settings['skin'] = 'tweaked'
      settings['web.theme_color'] = 'classic'

      user.update_column('settings', JSON.generate(settings))
    end
  end
end
