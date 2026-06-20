
var app = angular.module("movieApp", []);

app.controller("MovieController", function($scope) {

    $scope.movies = [
        {title:"Inception", genre:"Sci-Fi"},
        {title:"Avatar", genre:"Fantasy"},
        {title:"Interstellar", genre:"Adventure"}
    ];

    $scope.editMode = false;

    $scope.addMovie = function() {
        if ($scope.movie) {
            $scope.movies.push(angular.copy($scope.movie));
            $scope.movie = {};
        }
    };

    $scope.editMovie = function(index) {
        $scope.editIndex = index;
        $scope.movie = angular.copy($scope.movies[index]);
        $scope.editMode = true;
    };

    $scope.updateMovie = function() {
        $scope.movies[$scope.editIndex] = angular.copy($scope.movie);
        $scope.movie = {};
        $scope.editMode = false;
    };

    $scope.deleteMovie = function(index) {
        $scope.movies.splice(index, 1);
    };

});