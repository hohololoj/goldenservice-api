interface ExceptionItem{
	message: string
}
interface ExceptionsList{
	[key: string]: ExceptionItem
}


//1xxx - DB Error
//2xxx - DB Action Error
//3xxx - forbidden access error
const exceptions: ExceptionsList = {
	'1000':{
		message: 'process|process.env|mongoConnectionString is undefined'
	},
	'1001':{
		message: 'Couldnt connect to DB'
	},
	'2000':{
		message: 'Couldnt set cookie token in DB'
	},
	'2001':{
		message: 'Couldnt update csrf in DB'
	},
	'3000':{
		message: 'Wrong access cookie token in request'
	},
	'3001':{
		message: 'Wrong access ip in request'
	},
}

export default exceptions
