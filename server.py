from flask import Flask, render_template
import os

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/crew')
def crew():
    return render_template('crew.html')

@app.route('/technology')
def technology():
    return render_template('technology.html')

@app.route('/spaceship')
def spaceship():
    return render_template('spaceship.html')

if __name__ == '__main__':
    from waitress import serve
    PORT = int(os.environ.get('PORT', 8000))
    HOST = '0.0.0.0'
    serve(app, host=HOST, port=PORT)