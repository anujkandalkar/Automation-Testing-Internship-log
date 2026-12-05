pipeline {

    agent any

    stages {

        stage('Checkout Code') {
            steps {
                echo 'Fetching code from GitHub'
                checkout scm
            }
        }

        stage('Check Environment') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'git --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('OHRM_POMSampleDesign') {
                    bat 'npm ci'
                }
            }
        }

        stage('Install Playwright Browser') {
            steps {
                dir('OHRM_POMSampleDesign') {
                    bat 'npx playwright install chromium'
                }
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                dir('OHRM_POMSampleDesign') {
                    bat 'npx playwright test'
                }
            }
        }

    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'OHRM_POMSampleDesign/playwright-report/**, OHRM_POMSampleDesign/test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}