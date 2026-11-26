pipeline {
    agent any
    tools { nodejs 'node20' }
    triggers { pollSCM('* * * * *') }

    stages {
        stage('Clonar repositorio') {
            steps { checkout scm }
        }
        stage('Instalar dependencias') {
            steps { bat 'npm install' }
        }
        stage('Pruebas') {
            steps { bat 'npm test' }
        }
        stage('Construcción') {
            steps { bat 'npm run build' }
        }
        stage('Simulación de despliegue') {
            steps { bat 'echo Despliegue realizado correctamente en ambiente de pruebas' }
        }
    }
}