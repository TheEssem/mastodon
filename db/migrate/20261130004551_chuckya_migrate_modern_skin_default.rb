# frozen_string_literal: true

class ChuckyaMigrateModernSkinDefault < ActiveRecord::Migration[8.1]
  class Setting < ApplicationRecord; end

  def up
    Setting.reset_column_information

    return unless %w(glitch vanilla).include?(flavour)

    setting = Setting.find_by(var: 'skin')
    return unless setting.present? && setting.attributes['value'].present?

    theme = YAML.safe_load(setting.attributes['value'], permitted_classes: [ActiveSupport::HashWithIndifferentAccess, Symbol])
    return unless theme == 'modern'

    setting.update_column('value', "--- tweaked\n")
  end

  def down
    Setting.reset_column_information

    return unless %w(glitch vanilla).include?(flavour)

    setting = Setting.find_by(var: 'skin')
    return unless setting.present? && setting.attributes['value'].present?

    theme = YAML.safe_load(setting.attributes['value'], permitted_classes: [ActiveSupport::HashWithIndifferentAccess, Symbol])
    return unless theme == 'tweaked'

    setting.update_column('value', "--- modern\n")
  end

  private

  def flavour
    setting = Setting.find_by(var: 'flavour')
    return 'glitch' unless setting.present? && setting.attributes['value'].present?

    YAML.safe_load(setting.attributes['value'], permitted_classes: [ActiveSupport::HashWithIndifferentAccess, Symbol])
  end
end
