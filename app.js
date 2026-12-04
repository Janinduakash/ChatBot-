
function sendMessage() {

    let input = document.getElementById("userInput");
    let message = input.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    addMessage(message, "user");

    // Get chatbot reply
    let reply = getBotReply(message);

    // Display bot reply
    addMessage(reply, "bot");

    input.value = "";
}

function addMessage(message, sender) {

    let chatBox = document.getElementById("chatBox");

    let messageDiv = document.createElement("div");

    if (sender === "user") {
        messageDiv.className = "user-message";
    } else {
        messageDiv.className = "bot-message";
    }

    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {

    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! How are you?";
    }

    else if (message.includes("name")) {
        return "My name is Smart ChatBot.";
    }

    else if (message.includes("how are you")) {
        return "I am fine. Thank you!";
    }

    else if (message.includes("help")) {
        return "Sure! How can I help you?";
    }

    else if (message.includes("bye")) {
        return "Goodbye! Have a nice day.";
    }

    else {
        return "Sorry, I don't understand. Can you ask another question?";
    }
}

function clearChat() {

    let chatBox = document.getElementById("chatBox");

    chatBox.innerHTML = "";

    addMessage("Chat cleared! How can I help you?", "bot");
}

// Press Enter to send message
document.getElementById("userInput").addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
