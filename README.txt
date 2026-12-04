COMP 307 Project

Team: The Lorax Speaks for the Trees

Blossom: A tool that helps combat mental health issues

URL to the running website: https://fall2026-comp307-group03.cs.mcgill.ca/

Github: https://github.com/emmaarnautu/Comp307_project

Table of Members

    Emma Arnautu      |      Paige Braney      |      Ana Nikolaishvili      |      Evelyne Pigeon
    261239996         |      261231409         |      261265490              |      261298520
---------------------------------------------------------------------------------------------------
  index.html          |   stylesheet.css       |     Fully completed:        |   habits.php
  calendar.html       |   homepage.html        |     mail_config.php         |   shop.php
  landing.css.        |   dashboard.css        |     session.php             |   tree.php
  login.css           |   habits.html          |     login.php               |   calendar.php
  calendar.js         |   habits.css           |     register.php            |
  calendar_react.js   |   habits.js            |     weather.php             |
  login.html          |   settings.html        |     db.php                  |
  register.html       |                        |     user_time.php           |
  login.js            |   settings.css         |     helped with:            |
  register.js         |   settings.js          |     dashboard.js            |
                      |   change-password.html |     calendar.js             |
                      |   change-password.css  |     login.js                |
                      |   change-password.js   |     registration.js         |

-----------------------------------------------------------------------------
-----------------------------------------------------------------------------
By Ana Nikolaishvili 261265490
Backend Developer
No code was directly copied but these are example that were used as inspiration
My PHP code was first tested using unit tests that later were deleted.
The styling was taken from design patterns learned in comp 303, especially commenting.
Some inspiration was also taken from design by contract, injections, for weather I used some inspiration from the Singleton design pattern, etc...
I did also have previous experience with php in past, therefore some styling was also taken from that.

PHP Date and Timezone Management
Used PHP DateTimeZone and DateTimeImmutable to retrieve dates according to the user's saved timezone.
Reference:
https://www.php.net/manual/en/datetimeimmutable.construct.php
https://www.php.net/manual/en/datetimezone.construct.php

PHP and SQL reference:
https://www.w3schools.com/
Especially for PDO calls:
https://learningphp.org/lessons/08-working-with-databases

Weather reference:
Weather codes, examples that were adapted
https://open-meteo.com/en/docs
Location JS inspired from:
https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates
JS learned from:
https://www.w3schools.com/
I coded some JS for testing purposed of my code that was used in test.html, the test file was later removed however some of the js code was used by my teammates as inspiration and/or starter. I have had other projects where I did use JS so most of my knowledge comes from there and the rest from w3school.

AI disclosure:
AI was used as a supplementary learning and research tool for the development process.
Specifically, it was used to for example to choose OpenMeteo compared to other APIs. Also used it to help install mailer package as
it wasn't connecting, as well as Gmail acting up. I also used AI to find a good source for server commands:
https://www.digitalocean.com/community/tutorials/how-to-use-cron-to-automate-tasks-centos-8
At no point I had to copy and paste code. AI was primarily used to support my understanding of technical concepts, rather than to provide complete solutions.
-----------------------------------------------------------------------------------

By Paige Braney 261231409

I was one of the two frontend developers for this project.

The following icons were downloaded from Feather: https://feathericons.com/ (open source).

In the navigation bar:
home.svg
check-circle.svg
calendar.svg
settings.svg

On the habits page:
square.svg
check-square.svg
trash-2.svg

On the settings page:
lock.svg
log-out.svg

Hex codes for colours were picked using The Color Harmony Generator:
https://www.colorharmonygenerator.com/

All HTML, CSS, and JS was learned from
W3Schools: https://www.w3schools.com/ and COMP 307 lectures and material.

Claude Sonnet 5.5 was used to help with debugging the JS and for help with minor formatting
and styling issues with the HTML and CSS, but definitely not more than 30% of the code, and no
code was copied from Claude.
---------------------------------------------------------------------------------------------------
By Evelyne Pigeon 261298520

Weather icons by SPOcreativ on itch.io; https://spoadr.itch.io/
    Free/No attribution necessary.
Tree drawings, decorations, streak icons were hand drawn.

I followed PHP examples provided in lecture notes and seen on w3Schools and geeksforgeeks. Specifically:
 - Fetch API learnt from W3Schools :  https://www.w3schools.com/js/js_api_fetch.asp

I followed the parameterized queries examples from the owasp cheatsheet to protect against SQL injection and to correctly pass date values:
https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html

LLMs were used to help create habbittesting.html (specifically mapping to iterate over response elements) to test PHP functions and help debug, found on github and submission, not deployed on server. Was not used to generate any of the code in the PHP files.
--------------------------------------------------------------------------------------------------------

By Emma Arnautu 261239996
Front end Developer.
Icons were all downloaded from SVGRepo, an open-liscenced vector library:
https://www.svgrepo.com/

Landing Page:
/assets/landingPage/agenda.svg
/assets/landingPage/motivated.svg
/assets/landingPage/tasks.svg
/assets/landingPage/tracker.svg

Calendar Page:
/assets/moods/Great.svg
/assets/moods/Good.svg
/assets/moods/Ok.svg
/assets/moods/Sad.svg
/assets/moods/Awful.svg

HTML, CSS, JS
W3Schools: https://www.w3schools.com/ and COMP 307 lectures and material and help from teammates.
Videos: 10 modern layouts in 1 line of CSS: https://www.youtube.com/watch?v=qm0IfG1GyZU&t=185s

React-Calendar component:
Used the documentation: https://www.npmjs.com/package/react-calendar
Used GeeksforGeeks: https://www.geeksforgeeks.org/reactjs/event-calendar-using-react/
Watched videos: https://www.youtube.com/watch?v=_Og5aDRmWfk
Learned React at CodElle Concordia Web Development Workshop: I used their private slides as a guide on React basics.

AI Disclosure:
Using Claude to debug JavaScript for the calendar page. Used to debug syntax and logic errors
to fetch data from backend. Also used to figure out how to display a mood on the calendar and 
getting the mood from the day selected on the calendar.
Overall, I would say it is less than 30%, and most of the changes used from the AI suggestion came from my original, albeit 
buggy, code.

