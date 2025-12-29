# run.py
from app import create_app, db
from app.setup_default_admin import create_default_admin

app = create_app()

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
        create_default_admin()

    app.run(debug=True, host="0.0.0.0", port=5000)
