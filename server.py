from flask import Flask, render_template
from backend.chatbot import chat_post
from jinja2 import TemplateNotFound
import os

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

# Mission Control AI chatbot (the widget in static/js/chatbot.js talks to this)
@app.route('/api/chat', methods=['POST'])
def api_chat():
    return chat_post()

PAGES = {
    '/crew': 'crew.html',
    '/technology/spaceship': 'spaceship.html',
    '/technology/software': 'software.html',
    '/flight-log': 'log.html',
    '/interactive-learning': 'learning.html',
    '/news': 'news.html',
    '/learn-more': 'learn_more.html',
    '/reference': 'reference.html',
    '/solar-system': 'solar_system.html',
}

def add_page(path, template):
    app.add_url_rule(path, endpoint=template, view_func=lambda: render_template(template))

for path, template in PAGES.items():
    add_page(path, template)

@app.errorhandler(404)
@app.errorhandler(TemplateNotFound)
def not_found(e):
    return render_template(
        'error.html',
        code=404,
        title='Page Not Found',
        message="This page doesn't exist yet. Head back to the website using the button or navigation bar."
    ), 404

@app.errorhandler(500)
def server_error(e):
    return render_template(
        'error.html',
        code=500,
        title='Page Failure',
        message='Something went wrong on our end. Please refresh the page or return to the home page.'
    ), 500

if __name__ == '__main__':
    PORT = int(os.environ.get('PORT', 8000))
    HOST = '0.0.0.0'

    if os.environ.get('HOSTING') == 'production':
        # Just set this in PythonAnywhere as the .env file never changes
        from waitress import serve
        serve(app, host=HOST, port=PORT)
    else:
        # Localhost development server (debug mode)
        app.run(host=HOST, port=PORT, debug=True)