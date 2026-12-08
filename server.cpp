#include <iostream>
#include <fstream>
#include <string>
#include <cstring>
#include <algorithm>
#include <cctype>
#include <sys/socket.h>
#include <netinet/in.h>
#include <unistd.h>

using namespace std;

const int PORT = 8080;

string toLowerCase(string text) {
    transform(text.begin(), text.end(), text.begin(),
        [](unsigned char c) {
            return static_cast<char>(tolower(c));
        });
    return text;
}

void sendResponse(int client, const string& status,
                  const string& content) {
    string response =
        "HTTP/1.1 " + status + "\r\n"
        "Access-Control-Allow-Origin: *\r\n"
        "Access-Control-Allow-Methods: POST, OPTIONS\r\n"
        "Access-Control-Allow-Headers: Content-Type\r\n"
        "Content-Type: text/plain\r\n"
        "Content-Length: " + to_string(content.size()) + "\r\n"
        "Connection: close\r\n\r\n" +
        content;

    send(client, response.c_str(), response.size(), 0);
}

int main() {

    int serverSocket = socket(AF_INET, SOCK_STREAM, 0);

    if (serverSocket < 0) {
        cout << "Socket creation failed!" << endl;
        return 1;
    }

    int opt = 1;

    setsockopt(
        serverSocket,
        SOL_SOCKET,
        SO_REUSEADDR,
        &opt,
        sizeof(opt)
    );

    sockaddr_in serverAddress{};

    serverAddress.sin_family = AF_INET;
    serverAddress.sin_port = htons(PORT);
    serverAddress.sin_addr.s_addr = INADDR_ANY;

    if (::bind(
        serverSocket,
        (sockaddr*)&serverAddress,
        sizeof(serverAddress)
    ) < 0) {
        cout << "Port error! Port 8080 may already be in use." << endl;
        close(serverSocket);
        return 1;
    }

    if (listen(serverSocket, 10) < 0) {
        cout << "Server listening failed!" << endl;
        close(serverSocket);
        return 1;
    }

    cout << "================================" << endl;
    cout << "       FOODIFY SERVER" << endl;
    cout << "================================" << endl;
    cout << "Server running on port " << PORT << endl;
    cout << "Waiting for orders..." << endl;

    while (true) {

        int client = accept(serverSocket, nullptr, nullptr);

        if (client < 0) {
            continue;
        }

        string request;
        char buffer[4096];

        size_t headerEnd = string::npos;
        size_t contentLength = 0;

        while (true) {

            int bytes = recv(client, buffer, sizeof(buffer), 0);

            if (bytes <= 0) {
                break;
            }

            request.append(buffer, bytes);

            if (request.size() > 1000000) {
                break;
            }

            headerEnd = request.find("\r\n\r\n");

            if (headerEnd != string::npos) {

                string headers = request.substr(0, headerEnd);
                string lowerHeaders = toLowerCase(headers);

                size_t pos = lowerHeaders.find("content-length:");

                if (pos != string::npos) {

                    size_t valueStart = pos + 15;
                    size_t valueEnd = headers.find("\r\n", valueStart);

                    string lengthText = headers.substr(
                        valueStart,
                        valueEnd == string::npos
                            ? string::npos
                            : valueEnd - valueStart
                    );

                    try {
                        contentLength = stoull(lengthText);
                    }
                    catch (...) {
                        contentLength = 0;
                    }
                }

                if (request.size() >= headerEnd + 4 + contentLength) {
                    break;
                }

                if (contentLength == 0) {
                    break;
                }
            }
        }

        string response;

        if (request.find("OPTIONS ") == 0) {

            sendResponse(client, "204 No Content", "");

        }
        else if (request.find("POST /order ") == 0) {

            headerEnd = request.find("\r\n\r\n");

            if (headerEnd != string::npos) {

                string order = request.substr(headerEnd + 4);

                if (order.empty()) {

                    sendResponse(client, "400 Bad Request",
                                 "Empty order!");

                }
                else {

                    ofstream file("orders.txt", ios::app);

                    if (!file.is_open()) {

                        sendResponse(client, "500 Internal Server Error",
                                     "Could not save order!");

                    }
                    else {

                        file << order << endl;
                        file.close();

                        cout << endl;
                        cout << "New FOODIFY order received!" << endl;
                        cout << "Order saved to orders.txt" << endl;

                        sendResponse(client, "200 OK",
                                     "Order received successfully!");
                    }
                }

            }
            else {

                sendResponse(client, "400 Bad Request",
                             "Invalid request!");

            }

        }
        else {

            sendResponse(client, "404 Not Found",
                         "Page not found!");

        }

        close(client);
    }

    close(serverSocket);

    return 0;
}