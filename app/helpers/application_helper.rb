module ApplicationHelper
  def user_initials(user)
    user.name.to_s.split.map { |word| word[0] }.first(2).join.upcase
  end

  def time_zone_options
    ActiveSupport::TimeZone.all.map do |time_zone|
      [ "#{time_zone.tzinfo.name} (UTC#{time_zone.formatted_offset})", time_zone.tzinfo.name ]
    end
  end
end
