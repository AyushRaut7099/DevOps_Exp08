pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Code Ready'
            }
        }

        stage('Clean') {
            steps {
                bat 'docker compose down'
            }
        }

        stage('CI - Build') {
            steps {
                bat 'docker compose up --build -d'
            }
        }

        stage('CI - Test') {
            steps {
                bat 'docker ps'
            }
        }

        stage('CD - Deploy') {
            steps {
                echo 'Containers Running'
            }
        }

        stage('Verify') {
            steps {
                bat 'docker ps'
            }
        }
    }
}