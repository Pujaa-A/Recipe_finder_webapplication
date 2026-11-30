from flask import Flask, render_template, request, redirect, session, url_for
import mysql.connector

app = Flask(__name__)
app.secret_key = 'your_secret_key'

# Database
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="admin",
    database="userdb"
)
cursor = db.cursor()

# Home page shown first
@app.route('/')
def home():
    return render_template('home.html')

# Register
@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        uname = request.form['username']
        email = request.form['email']
        pwd = request.form['password']
        cursor.execute("INSERT INTO users (username, email, password) VALUES (%s, %s, %s)", (uname, email, pwd))
        db.commit()
        return redirect('/login')
    return render_template('register.html')

# Login
@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        uname = request.form['username']
        pwd = request.form['password']
        cursor.execute("SELECT * FROM users WHERE username=%s AND password=%s", (uname, pwd))
        user = cursor.fetchone()
        if user:
            session['username'] = uname
            return redirect('/index.html')
        else:
            return render_template('login.html', error='Invalid username or password')
    return render_template('login.html')

# Index (Recipe Page) - Protected
@app.route('/index.html')
def index():
    if 'username' in session:
        return render_template('index.html')
    else:
        return redirect('/login')

# About and Recipes Pages
@app.route('/about.html')
def about():
    return render_template('about.html')




# Logout
@app.route('/logout')
def logout():
    session.clear()
    return redirect('/')

if __name__ == "__main__":
    app.run(debug=True)
