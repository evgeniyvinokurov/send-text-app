(function(angular) {
  'use strict';
  
  function PostListController($scope) {
    $scope.$ctrl = this;

    $scope.$root.$on('authed', function(obj){
      $scope.user = $scope.$root.user;
      $scope.getPosts();
      $scope.$apply();
    })

    $scope.$root.$on('authorposted', function(obj){
      console.log("here 2")
      $scope.getPosts();
    })

    $scope.$root.$on('logout', function(obj){
      $scope.user = null;
      $scope.userpostslist = [];
      $scope.$apply();
    })    
    
    $scope.getPosts = function() { 
        var xhttp = new XMLHttpRequest();
        xhttp.onreadystatechange = function() {
            if (this.readyState == 4 && this.status == 200) {

              let data = JSON.parse(this.response);
              if (!data.status && data.length) {
                $scope.userpostslist = data;
              } else {
                $scope.userpostslist = [];
              }

              $scope.$apply();
            }
        };
        xhttp.open("GET", "/api/post/list?user=" + $scope.user.name + "&sessionId=" + $scope.$root.user.sessionId, true);
        xhttp.send();
    }
  }

  angular.module('SENDTEXT').component('postlist', {
    templateUrl: './client-app/components/postlist/postlist.html',
    controller: PostListController,
  });
  
})(window.angular);
