-- Up Migration
CREATE OR REPLACE FUNCTION notify_dish_change()
RETURNS trigger AS $$
BEGIN
  PERFORM pg_notify('dish_updates',
    json_build_object(
      'id', NEW.id,
      'name', NEW.name,
      'image_url', NEW.image_url,
      'is_published', NEW.is_published
    )::text
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER dish_update_trigger
AFTER UPDATE ON dishes
FOR EACH ROW
EXECUTE FUNCTION notify_dish_change();

-- Down Migration (for rollback)
DROP TRIGGER IF EXISTS dish_update_trigger ON dishes;
DROP FUNCTION IF EXISTS notify_dish_change();
