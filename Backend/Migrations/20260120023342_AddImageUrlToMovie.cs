using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class AddImageUrlToMovie : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "Movies",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie1", "Theatre1" },
                column: "ImageUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie2", "Theatre2" },
                column: "ImageUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie3", "Theatre3" },
                column: "ImageUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Movies",
                keyColumns: new[] { "MovieName", "TheatreName" },
                keyValues: new object[] { "Movie4", "Theatre4" },
                column: "ImageUrl",
                value: null);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "Movies");
        }
    }
}
