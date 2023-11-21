module.exports = {
	apps: [
		{
			name: 'spoeum_client_fe',
			script: 'node_modules/react-scripts/scripts/start.js',
			exec_mode: 'fork',
			instances: 1,
			env_production: {
				PORT: 3000,
				NODE_ENV: 'production',
			},
			env_development: {
				PORT: 3000,
				NODE_ENV: 'development',
			},
			output: './logs/console.log',
			error: './logs/consoleError.log',
		},
	],
}
