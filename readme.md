# Interact with an RDBMS using promises

This demo uses the mysql2 promise library to avoid you having to roll your own around the callbacks

It is a minimal solution to connect to and read some data from the database

I've added a compose file for those of you familiar with Docker and don't want to install MySql. We will use this approach later

Make sure you have MySql server running either as a service - i.e. you installed it, or as a container so the app can connect to it

This demo uses promises to interact with the database

You can create and populate the table using workbench or write and run the SQL statements provided

## Endpoints
**GET /people** get everyone from the person table
A query filter can be applied using **?lastName=**. lastName is case sensitive

**GET /person/:id** to get a specific person by their id
