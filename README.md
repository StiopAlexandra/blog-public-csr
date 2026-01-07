# Blog Frontend – CSR

This project represents the **public blog frontend implemented using
Client-Side Rendering (CSR)**.

It consumes the **Blog Backend API** and is designed to serve as a
comparison point against the SSR implementation.

## Responsibilities

- Display blog posts
- Fetch data in the browser
- Handle client-side navigation
- Display and submit comments
- Manage loading and error state

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- React Markdown

## Project setup

### Clone the repository

```bash
$ git clone https://github.com/StiopAlexandra/blog-public-csr.git
$ cd blog-public-csr
```

### Install dependencies

```bash
$ npm install
```

### Configure environment variables

Create a .env file based on the following example:

> VITE_API_URL=http://localhost:5004

### Run the project

```bash
$ npm run dev
```

The application will be available at:

> http://localhost:3001
