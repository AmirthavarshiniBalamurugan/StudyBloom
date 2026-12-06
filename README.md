# StudyBloom -- Smart Study Planner

**Plan Smart. Study Smart. Succeed Smart.**

StudyBloom is a browser-based study-planning application designed to
help students organise their study tasks, keep track of completion,
monitor overall progress, stay motivated, and use a countdown timer for
focused study sessions. It also provides an option to export a summary
of study activity as a PDF report.

The project is built with **HTML, CSS, and vanilla JavaScript**. It runs
in a web browser and uses the browser's `localStorage` to retain study
tasks and the streak value between visits.

## Project Overview

Students often need to manage several subjects, study-hour targets, and
deadlines at the same time. Without a clear plan, it can be difficult to
decide what to study, remember deadlines, or understand how much work
has been completed.

**StudyBloom provides a simple, central place to organise this
information.** A student can add a subject with the number of hours
planned and its deadline, mark the task as completed when finished, and
view an automatically updated progress percentage. The application also
includes a study streak display, motivational quotes, a countdown timer,
and a PDF report download option.

The project focuses on making everyday study planning straightforward
through a clean, interactive browser interface.

## Problem Statement

Students may use separate notes, calendars, or reminders to manage their
study schedules. This can make it harder to keep task details and
progress in one place. StudyBloom addresses this organisational problem
by bringing basic study planning and progress tracking features together
in one lightweight web application.

## Project Objectives

1.  Provide a simple way to add study tasks by subject.
2.  Allow students to record planned study hours and task deadlines.
3.  Make it possible to mark tasks as completed or pending.
4.  Display overall task completion as a percentage and progress bar.
5.  Maintain a study streak counter in browser storage.
6.  Offer motivational quotes to encourage consistent study habits.
7.  Provide a countdown timer for a focused study session.
8.  Generate a downloadable PDF report containing task and progress
    information.

## Key Features

### 1. Add Study Tasks

The task form accepts three details:

-   **Subject Name:** the subject or study activity.
-   **Study Hours:** the number of hours planned for that task.
-   **Deadline:** the target date for completing the task.

The application checks that all three fields have been entered. If a
field is missing, it displays an alert. Once a valid task is added, it
appears in the task list and the form fields are cleared.

### 2. View and Manage Tasks

Each task displays its subject, planned hours, and deadline. A checkbox
lets the student change its completion status. A Delete button removes
the task from the list.

Completed tasks receive a different visual style, including a
line-through effect and a light green background, making their status
easy to recognise.

### 3. Automatic Progress Tracking

StudyBloom calculates progress using the number of completed tasks
divided by the total number of tasks:

**Progress (%) = (Completed Tasks / Total Tasks) × 100**

The progress bar width and percentage label update when tasks are added,
completed, or deleted. If there are no tasks, progress is displayed as
0%.

For example, if 3 out of 5 tasks are completed:

`(3 / 5) × 100 = 60%`

### 4. Study Streak Counter

The application displays a study streak value. In the current JavaScript
implementation, the counter increases when a task is marked as
completed. The value is saved in `localStorage`, so it remains available
when the page is reopened in the same browser.

**Implementation detail:** this is currently a completion counter rather
than a calendar-based consecutive-day streak. Marking a task complete
again after changing it back to pending can increase the counter again.

### 5. Motivational Quotes

The motivation section contains a **New Quote** button. When clicked,
JavaScript selects a random message from a predefined list and displays
it on the page.

The current quote list includes short reminders about consistency,
focus, success, and gradual progress.

### 6. Pomodoro-Style Countdown Timer

The timer section provides three controls:

-   **Start:** begins the countdown.
-   **Pause:** stops the countdown while keeping the remaining time.
-   **Reset:** stops the countdown and restores the initial time.

The current timer is configured for **one minute (1:00)**. It updates
the displayed time every second. When the countdown reaches zero, the
current timer logic displays a break reminder alert.

Although the interface calls this a Pomodoro Timer, the current
configured duration is one minute, not the traditional 25-minute study
interval.

### 7. Download Study Report

The **Download Study Report** button creates a PDF file named
`Smart_Study_Report.pdf`.

The report includes:

-   Report title
-   Date on which the report was generated
-   Total number of tasks
-   Number of completed tasks
-   Number of pending tasks
-   Displayed study streak value
-   Individual task details, including subject, planned hours, deadline,
    and completion status

The PDF is generated in the browser using the jsPDF library loaded
through a CDN. If the task list is long, the code adds another PDF page
when the content reaches the page limit.

------------------------------------------------------------------------

## Technology Stack

  -----------------------------------------------------------------------
  Technology / Library                Purpose in the project
  ----------------------------------- -----------------------------------
  HTML5                               Defines the page structure, input
                                      fields, task area, timer, progress
                                      section, and popup markup.

  CSS3                                Controls layout, colours,
                                      gradients, spacing, buttons, task
                                      appearance, responsive styling, and
                                      popup transitions.

  JavaScript (Vanilla JS)             Implements task management,
                                      progress calculation, local
                                      storage, quotes, timer controls,
                                      and PDF report generation.

  Browser `localStorage`              Stores the task list and streak
                                      value in the user's browser.

  jsPDF 2.5.1                         Generates the downloadable study
                                      report as a PDF.
  -----------------------------------------------------------------------

No front-end framework is used in the supplied implementation.

## How the Application Works

The application follows a simple browser-based flow:

1.  The browser loads `web.html`, which builds the StudyBloom interface.
2.  `style.css` applies the visual design.
3.  `script.js` runs after the page content has loaded.
4.  JavaScript reads previously saved tasks and the streak value from
    `localStorage`.
5.  The task list is rendered on the page and the progress display is
    calculated.
6.  When the student interacts with the controls, JavaScript updates the
    relevant data and refreshes the interface.
7.  Task and streak data are saved in browser storage.
8.  When the student selects the report button, jsPDF creates a PDF from
    the stored task data.

### Main Task-Management Flow

``` text
Open StudyBloom
      |
      v
Load saved tasks and streak
      |
      v
Display tasks and calculate progress
      |
      v
Enter subject, hours, and deadline
      |
      v
Validate the input
      |
      v
Add task to the task list
      |
      v
Save data in localStorage
      |
      v
Refresh task list and progress
      |
      v
Mark task complete or delete task
      |
      v
Save and refresh the displayed data
```

## Project Structure

Keep the three project files in the same folder:

``` text
StudyBloom/
│
├── web.html       # Main HTML page and application layout
├── style.css      # Styling and responsive layout
├── script.js      # Application functionality and logic
└── README.md      # Project documentation
```

### File Responsibilities

**`web.html` -- Structure**

-   Sets up the page title and viewport configuration.
-   Links the CSS stylesheet.
-   Defines the task input fields and Add Task button.
-   Provides the progress bar and streak display.
-   Defines the task-list container.
-   Adds the motivational quote section.
-   Defines the timer controls.
-   Adds the PDF report button and popup markup.
-   Loads jsPDF and the JavaScript file.

**`style.css` -- Presentation**

-   Creates the purple gradient page background.
-   Styles the central application container.
-   Defines the appearance of input fields and buttons.
-   Styles task cards and completed tasks.
-   Adds the progress-bar design and transition.
-   Provides a responsive adjustment for smaller screens.
-   Styles the popup overlay and popup box.

**`script.js` -- Functionality**

-   Loads saved tasks and streak information.
-   Adds, displays, completes, and deletes tasks.
-   Saves task information to `localStorage`.
-   Calculates and displays task progress.
-   Selects and displays motivational quotes.
-   Controls the countdown timer.
-   Creates the PDF study report using jsPDF.
-   Contains functions for showing and closing the popup.

## Installation and Setup

### Requirements

-   A modern web browser such as Google Chrome, Microsoft Edge, or
    Firefox.
-   The three supplied project files: `web.html`, `style.css`, and
    `script.js`.
-   An internet connection when loading the jsPDF library from its CDN.

### Run Locally

1.  Download or clone the project files.
2.  Place `web.html`, `style.css`, and `script.js` in the same folder.
3.  Open `web.html` in a web browser.
4.  Start adding study tasks and using the available features.

The project does not require a backend server or database for its
current functionality. It stores its data in the browser's local
storage.

> **Note:** If the jsPDF CDN cannot be reached, the main page may still
> load, but PDF generation may not work.

## How to Use StudyBloom

1.  Open the application in a browser.
2.  Enter a subject name in the Subject Name field.
3.  Enter the planned number of study hours.
4.  Select a deadline.
5.  Click **Add Task**.
6.  View the task in the task list.
7.  Tick its checkbox when the task is completed.
8.  Observe the updated progress bar and percentage.
9.  Use **New Quote** to display another motivational message.
10. Use **Start**, **Pause**, and **Reset** to control the countdown.
11. Click **Download Study Report** to export the current task summary
    as a PDF.

## Application Logic

The main JavaScript operations are organised around the following
functions:

  -----------------------------------------------------------------------
  Function                            Responsibility
  ----------------------------------- -----------------------------------
  `addTask()`                         Reads the form values, validates
                                      them, creates a task object, saves
                                      it, and refreshes the task list.

  `toggleTask(index)`                 Changes the selected task's
                                      completion status and updates the
                                      saved data and display.

  `deleteTask(index)`                 Removes a task using its position
                                      in the task array.

  `renderTasks()`                     Rebuilds the task list in the page
                                      and triggers a progress update.

  `updateProgress()`                  Calculates the completed-task
                                      percentage and updates the progress
                                      bar and text.

  `saveTasks()`                       Saves the task array as JSON in
                                      `localStorage`.

  `generateQuote()`                   Selects a random motivational quote
                                      and displays it.

  `startTimer()`                      Starts the one-second countdown
                                      interval if a timer is not already
                                      running.

  `pauseTimer()`                      Clears the running interval while
                                      preserving the remaining time.

  `resetTimer()`                      Stops the timer and restores the
                                      initial one-minute duration.

  `updateTimer()`                     Formats the remaining time as
                                      minutes and seconds for display.

  `showPopup()`                       Sets the popup title, message, and
                                      image, then displays the popup.

  `closePopup()`                      Hides the popup.
  -----------------------------------------------------------------------

## Data Storage

StudyBloom uses the browser's built-in `localStorage` rather than a
remote database.

  Storage key   Stored value
  ------------- -------------------------------------------------------
  `tasks`       JSON representation of the task array.
  `streak`      The streak counter as a number stored in string form.

A task is represented by an object with these properties:

``` javascript
{
    subject: "Mathematics",
    hours: "2",
    deadline: "2026-12-10",
    completed: false
}
```

Because the data is stored locally, it is associated with the browser
and device being used. It is not automatically synchronised across
different devices or browsers. Clearing the browser's site data can
remove the saved information.

## PDF Study Report

The report is generated on the client side. When the download button is
clicked, the script:

1.  Creates a jsPDF document.
2.  Adds the report heading and generation date.
3.  Counts the total, completed, and pending tasks.
4.  Adds the current streak value.
5.  Writes each task's subject, planned hours, deadline, and status.
6.  Adds a new page when the content exceeds the available page space.
7.  Saves the result as `Smart_Study_Report.pdf`.

This makes it possible for a student to keep or share a snapshot of
their study plan and task status.

## User Interface and Design

The interface uses a purple gradient background with a centred,
translucent application container. Rounded corners, spacing, and hover
effects are used to make the controls clear and approachable.

The design includes:

-   A central layout with a maximum width of 800 pixels.
-   A purple gradient background and translucent container.
-   Orange action buttons with a hover-scale effect.
-   White task cards for readability.
-   A green style for completed tasks.
-   An animated progress-bar transition.
-   A responsive CSS rule for screens up to 768 pixels wide.
-   A centred popup overlay with a scale transition.

The visual layout is defined in CSS and the content and controls are
defined in HTML.

## Current Implementation Notes

The README describes the functionality represented in the supplied
source files. A few details should be checked before presenting or
deploying the project:

1.  **Timer completion and popup code:** the supplied `script.js`
    contains an additional `if (timeLeft <= 0)` block outside the
    `DOMContentLoaded` callback. However, `timeLeft` and `timer` are
    declared inside that callback, so they are not accessible from the
    outside block. As written, this can cause a `ReferenceError` when
    the script loads.
2.  **Timer sound:** the additional timer-completion block calls
    `timerSound.play()`, but no `timerSound` variable or audio element
    is defined in the supplied HTML/JavaScript.
3.  **Popup integration:** the HTML and CSS define a popup, and
    JavaScript defines `showPopup()` and `closePopup()`. However, the
    supplied timer completion handler needs to be moved into the timer's
    valid scope and corrected before the popup can be relied on to
    appear at the end of the countdown.
4.  **Streak behaviour:** the current counter increases whenever a task
    is changed to completed. It does not check dates or consecutive
    study days, and it does not decrease when a task is changed back to
    pending.
5.  **Timer duration:** the timer starts at one minute. A configurable
    study/break duration could be added if a full Pomodoro workflow is
    intended.

These are implementation observations from the supplied code, not
additional features claimed by the project.

## Possible Future Improvements

The following enhancements could make StudyBloom more complete:

-   Add edit-task functionality so students can update an existing
    subject, number of hours, or deadline.
-   Add filters for all, pending, and completed tasks.
-   Sort tasks by deadline or subject.
-   Add overdue-task highlighting.
-   Allow users to configure study and break durations.
-   Implement a true calendar-based streak that checks consecutive study
    dates.
-   Add sound or browser notifications when a timer finishes.
-   Improve PDF formatting with clearer sections, page headings, and a
    progress summary.
-   Add charts to show study progress over time.
-   Add user accounts and cloud storage if cross-device synchronisation
    is required.
-   Improve form validation, including checks that study hours are
    positive numbers.
-   Add accessibility improvements such as clearer labels, keyboard
    support, and screen-reader-friendly status messages.

## Learning Outcomes

This project demonstrates practical use of:

-   Structuring a web application with HTML.
-   Styling an interactive interface with CSS.
-   Handling user actions with JavaScript event handlers.
-   Working with arrays and objects to manage task data.
-   Updating page content dynamically through DOM manipulation.
-   Saving and retrieving browser data using `localStorage`.
-   Using timers and JavaScript intervals.
-   Calculating task-completion statistics.
-   Integrating a third-party JavaScript library (jsPDF).
-   Generating and downloading a PDF report in the browser.
-   Organising a small front-end project into separate HTML, CSS, and
    JavaScript files.

------------------------------------------------------------------------

## Project Summary

**StudyBloom is a lightweight, front-end study planner that helps
students organise subject-wise study tasks, record planned hours and
deadlines, track task completion, view a progress indicator, maintain a
simple completion counter, use motivational quotes, run a countdown
timer, and export a PDF study report.**

It demonstrates how HTML, CSS, and JavaScript can be combined to build a
practical, interactive productivity tool without requiring a backend for
its current feature set.
