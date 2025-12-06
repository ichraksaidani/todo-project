module.exports = {
	HOST: 'localhost',
	USER: 'postgres',
	PASSWORD: 'ichrak',
	DB: 'peandb',
	dialect: 'postgres',
	pool: {
		max: 5,
		min: 0,
		acquire: 30000,
		idle: 10000,
	},
};
