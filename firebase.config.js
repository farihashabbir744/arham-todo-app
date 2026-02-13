  var firebaseConfig = {
    apiKey: "AIzaSyB_-RQ3qzQcPtBiXJTHvpsXlddEdGlZd6Q",
    authDomain: "arham-todo-app.firebaseapp.com",
    databaseURL: "https://arham-todo-app-default-rtdb.firebaseio.com",
    projectId: "arham-todo-app",
    storageBucket: "arham-todo-app.firebasestorage.app",
    messagingSenderId: "558651701427",
    appId: "1:558651701427:web:c8e6cd92e309757f14d8c6",
    measurementId: "G-6JZF1W0FLD"
  };

  // Initialize Firebase
firebase.initializeApp(firebaseConfig);
var database = firebase.database();
window.database = database;
