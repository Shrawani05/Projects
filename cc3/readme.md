folder->myloginpage
<!-- app.py -->
from flask import Flask, render_template, request

app = Flask(__name__)

USERNAME = "admin"
PASSWORD = "1234"

@app.route('/')
def home():
    return render_template('login.html')

@app.route('/login', methods=['POST'])
def login():
    username = request.form['username']
    password = request.form['password']

    if username == USERNAME and password == PASSWORD:
        return "<h2>Login Successful</h2>"
    else:
        return "<h2>Invalid Username or Password</h2>"

if __name__ == '__main__':
    app.run(debug=True)

<!-- requirement.txt -->
Flask
gunicorn


<!-- Procfile -->
web: gunicorn app:app


<!-- Crete a Folder inside this called templates and then create file index.html -->
<!DOCTYPE html>
<html>
<head>
    <title>Login Page</title>
</head>
<body>
    <h2>Login Form</h2>

    <form action="/login" method="POST">
        <input type="text" name="username" placeholder="Enter Username" required>
        <input type="password" name="password" placeholder="Enter Password" required>
        <button type="submit">Login</button>
    </form>
</body>
</html>