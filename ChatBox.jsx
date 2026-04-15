import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Button,
    ScrollView
} from "react-native";

import { handleInput, clearInput, startChat } from "../chatLogic.js";

export function ChatBox() {
    const [input, setInput] = useState("");

    // START WITH WELCOME MESSAGE
    const [messages, setMessages] = useState(() => {
        let startMessages = startChat();
        return startMessages.map(msg => `Bot: ${msg}`);
    });

    function sendMessage() {
        if (input.trim() === "") return;

        // user message
        let newMessages = [...messages, `You: ${input}`];

        // bot responses 
        let responses = handleInput(input);

        // bot responses
        responses.forEach(res => {
            newMessages.push(`Bot: ${res}`);
        });

        setMessages(newMessages);
        setInput("");
    }

    function resetChat() {
        clearInput();

        // RESET TO WELCOME MESSAGE 
        let startMessages = startChat();
        setMessages(startMessages.map(msg => `Bot: ${msg}`));
    }

    return (
        <View style={{ padding: 20 }}>
            
            <ScrollView style={{ height: 300, marginBottom: 10 }}>
                {messages.map((msg, index) => (
                    <Text key={index}>{msg}</Text>
                ))}
            </ScrollView>

            <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Type your message..."
                style={{
                    borderWidth: 1,
                    padding: 10,
                    marginBottom: 10
                }}
            />

            <Button title="Send" onPress={sendMessage} />
            <Button title="Reset" onPress={resetChat} />

        </View>
    );
}