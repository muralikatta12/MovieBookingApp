using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class SeedAdminUser : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "DateBooked",
                table: "Tickets",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie1", "Theatre1" },
                column: "Status",
                value: "AVAILABLE");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie2", "Theatre2" },
                column: "Status",
                value: "AVAILABLE");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie3", "Theatre3" },
                column: "Status",
                value: "AVAILABLE");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie4", "Theatre4" },
                column: "Status",
                value: "AVAILABLE");

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "ContactNumber", "Email", "FirstName", "LastName", "LoginId", "Password", "Role" },
                values: new object[] { 1, "0000000000", "admin@movieapp.local", "Admin", "User", "admin", "$2a$11$LHvv7H1gO991Tf28KMfkxeHnEaClhNGpLiUL1.gDmTgMR1t.d9BTu", "Admin" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DropColumn(
                name: "DateBooked",
                table: "Tickets");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie1", "Theatre1" },
                column: "Status",
                value: "Available");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie2", "Theatre2" },
                column: "Status",
                value: "Available");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie3", "Theatre3" },
                column: "Status",
                value: "Available");

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie4", "Theatre4" },
                column: "Status",
                value: "Available");
        }
    }
}
