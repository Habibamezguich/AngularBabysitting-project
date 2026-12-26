# KidZone, web app

**My graduation project (PFE) for a Bachelor's degree in Business Information Systems, 2023.**

KidZone helps parents find a student babysitter, and helps students find work. This is the web app; the server is in [KidZone, API](https://github.com/Habibamezguich/API-project). The interface is in French.

![KidZone home page](docs/home.png)

## What it does

**Parents** create an account, post a job offer, edit it, look through candidates by city and write to them.

**Students** create a profile with their experience and documents, read the job offers and answer by message.

Both sides have their own sign-in, account settings, FAQ and pages that open only after signing in.

| How students are checked | Student sign-up |
|---|---|
| ![The verification steps for students](docs/process.png) | ![The student sign-up form](docs/signup.png) |

## Built with

Angular 15, TypeScript, RxJS and Bootstrap 5.

## Run it

```bash
npm install
npm start
```

Open `http://localhost:4200/home`. Signing up, offers and messages need the [API](https://github.com/Habibamezguich/API-project) running on port 8000.

## About this project

KidZone was built for my degree, as a complete product: the idea, the two user journeys, the web app and its [API](https://github.com/Habibamezguich/API-project). It runs locally and is not a live service. The testimonials and team on its pages are sample content.
