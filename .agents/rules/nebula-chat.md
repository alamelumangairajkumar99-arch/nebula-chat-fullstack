# Nebula Chat – AI Development Rules

## 1. Project Overview
- The project name is Nebula Chat.
- It is a full-stack real-time chat application.
- The frontend uses React with Vite.
- The backend uses Node.js and Express.
- MongoDB will be used for database management.
- Socket.IO will be used for real-time communication.

## 2. Development Approach
- Work step by step, completing one task before moving to the next.
- Explain every change in simple language.
- Assume the developer is a beginner.
- Do not skip any implementation steps.
- Avoid unnecessary changes to existing working code.
- Test each feature before proceeding.

## 3. Code Quality
- Write clean, readable, and well-organized code.
- Use meaningful variable, function, and component names.
- Keep frontend and backend code separate.
- Reuse components and functions wherever appropriate.
- Avoid unnecessary duplication.
- Add comments wherever they help explain complex logic.

## 4. Frontend Guidelines
- Use React functional components and hooks.
- Maintain a consistent and responsive user interface.
- Follow the Nebula Chat theme using dark backgrounds and purple/blue accents.
- Organize components into appropriate folders.
- Handle loading states and error messages properly.

## 5. Backend Guidelines
- Use Express.js for REST API development.
- Follow REST API conventions.
- Organize routes, controllers, and middleware properly.
- Use appropriate HTTP methods: GET, POST, PUT, PATCH, and DELETE.
- Return meaningful status codes and error messages.

## 6. Database Guidelines
- Use MongoDB for storing application data.
- Design appropriate schemas and relationships.
- Validate data before saving it.
- Never expose database credentials.

## 7. Real-Time Communication
- Use Socket.IO for real-time messaging.
- Handle connection and disconnection events.
- Implement online status and typing indicators when required.
- Ensure messages are delivered and displayed correctly.

## 8. Security Guidelines
- Never hardcode passwords, API keys, or secrets.
- Store sensitive information in environment variables.
- Never commit `.env` files or `node_modules` to GitHub.
- Validate and sanitize user input.
- Implement secure authentication and authorization.

## 9. API Validation
- Use Zod for validating incoming data wherever appropriate.
- Return clear validation error messages.
- Never trust unvalidated user input.

## 10. Generative AI Integration
- Add Generative AI features only after the core chat application works.
- Keep AI-related code modular.
- Store API keys securely in environment variables.
- Handle AI API errors and unexpected responses.
- Explain how each AI feature works.

## 11. Git and Version Control
- Use meaningful Git commit messages.
- Commit working changes regularly.
- Do not commit secrets, dependencies, or generated build files.
- Keep the GitHub repository organized.

## 12. Important Instruction
Always explain what needs to be created, where to create it, what code to add, and how to run and test it. Do not skip steps or assume prior knowledge.