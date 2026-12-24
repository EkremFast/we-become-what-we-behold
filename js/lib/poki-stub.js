// Stand-in for the Poki ad SDK: the game code calls these, but nothing is loaded or tracked.
window.PokiSDK = {
	init: function(){ return Promise.resolve(); },
	setDebug: function(){},
	gameLoadingStart: function(){},
	gameLoadingFinished: function(){},
	gameplayStart: function(){},
	gameplayStop: function(){}
};
