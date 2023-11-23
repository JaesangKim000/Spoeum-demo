module.exports = {
	apps: [
		{
			name: 'spoeum_client_fe',
			script: 'yarn',
			args: 'serve -s build -p 3000',
			exec_mode: 'fork',
			instances: 1,
			env_development: {
				PORT: 3000,
				NODE_ENV: 'development',
			},
			env_production: {
				PORT: 3000,
				NODE_ENV: 'production',
			},

			output: './logs/console.log',
			error: './logs/consoleError.log',
		},
	],

	deploy: {
		production: {
			user: 'SSH_USERNAME',
			host: 'SSH_HOSTMACHINE',
			ref: 'origin/master',
			repo: 'GIT_REPOSITORY',
			path: 'DESTINATION_PATH',
			'pre-deploy-local': '',
			'post-deploy': 'npm install && pm2 reload ecosystem.config.js --env production',
			'pre-setup': '',
		},
	},
}
