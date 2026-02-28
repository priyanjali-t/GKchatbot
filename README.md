# GK Bot - Interactive Chatbot

An interactive chatbot application built with Node.js, Express, and JavaScript that serves as an intelligent virtual assistant for facts and information.

## Features

- **General Knowledge**: Explore facts across science, history, geography, and more
- **Conversational AI**: Natural dialogue with intelligent responses
- **Educational**: Learn new things with every interaction
- **Real-time**: Instant responses and up-to-date information
- **Interactive Dashboard**: Clean and intuitive user interface
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Architecture**: MVC Pattern
- **API**: RESTful API

## Project Structure

```
chatbot/
├── controllers/
│   └── chat.controller.js
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── routes/
│   └── chat.routes.js
├── services/
│   └── bot.service.js
├── utils/
│   ├── general_knowledge.js
│   └── responses.js
├── .env
├── package.json
├── server.js
└── README.md
```

## Installation

1. **Clone the repository** (or navigate to your project directory):
   ```bash
   cd d:\PRIYANJALI PRO\PROJECTS\chatbot
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory with the following content:
   ```
   PORT=3000
   ```

4. **Start the server**:
   ```bash
   npm start
   # or
   node server.js
   ```

5. **Open your browser** and visit `http://localhost:3000`

## Usage

1. Visit the application at `http://localhost:3000`
2. Click the floating chat icon to open the chat interface
3. Type your question in the input field
4. Press Enter or click the send button to get a response
5. Use the dashboard features to explore different functionalities

## API Endpoints

- `GET /` - Main dashboard page
- `POST /api/chat` - Chat endpoint for sending messages and receiving responses

## Components

### Frontend
- **index.html**: Main dashboard with feature cards and quick actions
- **script.js**: Handles chat functionality and API communication
- **style.css**: Styling for the entire application

### Backend
- **server.js**: Main server file
- **routes/chat.routes.js**: Defines API routes
- **controllers/chat.controller.js**: Handles API request logic
- **services/bot.service.js**: Business logic for chat responses
- **utils/general_knowledge.js**: Contains general knowledge data
- **utils/responses.js**: Predefined responses and utilities

## Customization

1. **Add new responses**: Modify `utils/responses.js` to add new bot responses
2. **Expand knowledge base**: Update `utils/general_knowledge.js` with more information
3. **Styling**: Customize `public/style.css` to change the appearance
4. **Features**: Add new feature cards in `public/index.html`

## Troubleshooting

- **Port already in use**: Change the PORT value in your `.env` file
- **Module not found**: Run `npm install` to install missing dependencies
- **API errors**: Check server console for backend errors

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Font Awesome for icons
- Express.js for the web framework
- The open-source community for various libraries and tools used in this project"# GKchatbot" 
"# GKchatbot" 
