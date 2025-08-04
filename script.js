(function(){
    var script = {
 "backgroundPreloadEnabled": true,
 "data": {
  "name": "Player1306"
 },
 "children": [
  "this.MainViewer",
  "this.veilPopupPanorama",
  "this.zoomImagePopupPanorama",
  "this.closeButtonPopupPanorama"
 ],
 "id": "rootPlayer",
 "class": "Player",
 "width": "100%",
 "scrollBarMargin": 2,
 "paddingRight": 0,
 "start": "this.init()",
 "mobileMipmappingEnabled": false,
 "contentOpaque": false,
 "scrollBarWidth": 10,
 "minHeight": 20,
 "downloadEnabled": false,
 "paddingLeft": 0,
 "defaultVRPointer": "laser",
 "verticalAlign": "top",
 "scripts": {
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "existsKey": function(key){  return key in window; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "registerKey": function(key, value){  window[key] = value; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getKey": function(key){  return window[key]; },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "unregisterKey": function(key){  delete window[key]; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } }
 },
 "minWidth": 20,
 "height": "100%",
 "borderSize": 0,
 "desktopMipmappingEnabled": false,
 "gap": 10,
 "overflow": "visible",
 "paddingBottom": 0,
 "definitions": [{
 "initialPosition": {
  "yaw": 3.45,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5AE35253_725A_78BC_41C0_D000C076DD1D",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 149.98,
   "backwardYaw": -147.57,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8"
  },
  {
   "yaw": 97.4,
   "backwardYaw": 8.38,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6F89DED2_7266_49BF_41D6_B3324159A583"
  }
 ],
 "label": "IMG_20250803_191218_00_087",
 "id": "panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8",
 "class": "Panorama",
 "overlays": [
  "this.overlay_50BD4196_726A_3BA7_41D9_AA9DA9776052",
  "this.overlay_500C5FDA_726B_C7AC_41A3_46FB723507E4",
  "this.overlay_509E564E_726B_D8A7_41B8_39770853B4A6",
  "this.popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -73.64,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_569D831E_725A_78A7_41D9_BD310029C81B",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "items": [
  {
   "media": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7D874237_721D_3880_41C7_BE57CE4D10F2",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_62FD3A83_7233_4980_41D6_3B9260980532",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_62FD3A83_7233_4980_41D6_3B9260980532_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_6229BE2B_7235_4881_41A0_AD917530F367",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_6229BE2B_7235_4881_41A0_AD917530F367_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_636DC44B_7235_5880_41C4_25D4FF9129E7",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_608A6E39_723D_4880_41B0_BD2E040B6489",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_608A6E39_723D_4880_41B0_BD2E040B6489_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 17)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 17, 18)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB63328_725A_38EC_41B7_001CCEF4D047",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 18, 19)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB26B02_725A_489F_41D5_AC231FFE5342",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 19, 20)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 20, 21)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 21, 22)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 22, 23)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 23, 24)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 24, 25)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 25, 26)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 26, 27)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 27, 28)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 28, 29)",
   "player": "this.MainViewerPanoramaPlayer",
   "camera": "this.panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_camera",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_6F89DED2_7266_49BF_41D6_B3324159A583",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 29, 0)",
   "player": "this.MainViewerPanoramaPlayer",
   "end": "this.trigger('tourEnded')",
   "camera": "this.panorama_6F89DED2_7266_49BF_41D6_B3324159A583_camera",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "levels": [
  {
   "url": "media/popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6_0_0.png",
   "width": 2350,
   "height": 2700,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6_0_1.png",
   "width": 1782,
   "height": 2048,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6_0_2.png",
   "width": 891,
   "height": 1024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6_0_3.png",
   "width": 445,
   "height": 512,
   "class": "ImageResourceLevel"
  }
 ],
 "id": "ImageResource_576F86F5_7259_D964_41C7_0D18DE3A402E",
 "class": "ImageResource"
},
{
 "initialPosition": {
  "yaw": -63.28,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_562692B4_725A_79E4_41CD_1555987B4E5E",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 22.07,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56926323_725A_789C_41DC_681EDBD84540",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -118.21,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5476B3BA_725A_7FEF_41C8_E5052FC89E4E",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -60.7,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_560D72D4_725A_79A4_41D0_625A61627580",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -29.84,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5611B2CF_725A_79A4_41BF_59E1C452A093",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 124.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_571E1360_725A_789C_41D2_02774C464B34",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 104.19,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57C0D392_725A_7FBF_41D4_7BC436E27E63",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 52.34,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_541133E6_725A_7F67_41DB_FE8E46E7226D",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 53.8,
   "backwardYaw": 72.02,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407"
  }
 ],
 "label": "IMG_20250803_192839_00_108",
 "id": "panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C",
 "class": "Panorama",
 "overlays": [
  "this.overlay_53C3BA02_726E_489C_418F_3711741D8850",
  "this.overlay_50073AF0_726E_C97B_41C3_E706A9E05006",
  "this.popup_5135215C_726E_58A4_41D6_37BAD530ABFE"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 154.53,
   "backwardYaw": 63.59,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF"
  },
  {
   "yaw": -91.32,
   "backwardYaw": 61.79,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7D874237_721D_3880_41C7_BE57CE4D10F2"
  },
  {
   "yaw": -38.28,
   "backwardYaw": 94.72,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636"
  },
  {
   "yaw": 31.37,
   "backwardYaw": 134.39,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_62FD3A83_7233_4980_41D6_3B9260980532"
  }
 ],
 "label": "IMG_20250803_190455_00_081",
 "id": "panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA",
 "class": "Panorama",
 "overlays": [
  "this.overlay_7C919790_7215_C780_41CD_A254CB3D8A59",
  "this.overlay_621FC542_720D_3880_41D3_8499B8E4D0A7",
  "this.overlay_62458EE0_720D_C980_417C_243FCE8CA590",
  "this.overlay_62A43472_720D_D880_41C2_6ECDB96E563D"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 107.04,
   "backwardYaw": 168.38,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F"
  }
 ],
 "label": "IMG_20250803_192035_00_095",
 "id": "panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D",
 "class": "Panorama",
 "overlays": [
  "this.overlay_612E2927_726A_C8E4_41D6_78504F738893",
  "this.overlay_6B4A944C_727A_D8A4_41DB_45DF1BD5EDBC",
  "this.popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -85.28,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_546A73BF_725A_7FE4_41C2_7119583623EB",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -41.74,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56FEC2DF_725A_79A4_41C5_B7A75736F661",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -148.63,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5A0A723F_725A_78E4_41DB_011F46EFFADE",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "rotationY": 0,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "showEasing": "cubic_in",
 "showDuration": 500,
 "id": "popup_53CA272F_726A_58E4_41C8_C72ED8383E67",
 "rotationX": 0,
 "rotationZ": 0,
 "class": "PopupPanoramaOverlay",
 "hideDuration": 500,
 "hideEasing": "cubic_out",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_53CA272F_726A_58E4_41C8_C72ED8383E67_0_2.png",
    "width": 891,
    "height": 1024,
    "class": "ImageResourceLevel"
   }
  ]
 },
 "pitch": 2.64,
 "yaw": 129.62,
 "hfov": 10.75
},
{
 "initialPosition": {
  "yaw": -17.43,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57D77387_725A_7FA5_41CE_4897C069A668",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 106.36,
   "backwardYaw": 11.12,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB63328_725A_38EC_41B7_001CCEF4D047"
  },
  {
   "yaw": -70.08,
   "backwardYaw": -146.19,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F"
  },
  {
   "yaw": 20.8,
   "backwardYaw": 37.87,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB26B02_725A_489F_41D5_AC231FFE5342"
  },
  {
   "yaw": -157.93,
   "backwardYaw": -68.45,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F"
  }
 ],
 "label": "IMG_20250803_192404_00_098",
 "id": "panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6",
 "class": "Panorama",
 "overlays": [
  "this.overlay_67137FD4_726A_C7BB_41D7_FEE5CD78206F",
  "this.overlay_67E84D78_726A_4B6B_41A1_47E3A9A1BC94",
  "this.overlay_67C715CE_726A_7BA7_41D7_6912197A4F58",
  "this.overlay_51A36887_7266_49A4_41DB_F9F762F650A4"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -146.19,
   "backwardYaw": -70.08,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6"
  },
  {
   "yaw": 116.72,
   "backwardYaw": -29.49,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82"
  },
  {
   "yaw": -57.63,
   "backwardYaw": 59.76,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C"
  },
  {
   "yaw": 42.92,
   "backwardYaw": -34.8,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B"
  },
  {
   "yaw": 168.38,
   "backwardYaw": 107.04,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D"
  }
 ],
 "label": "IMG_20250803_192000_00_094",
 "id": "panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F",
 "class": "Panorama",
 "overlays": [
  "this.overlay_639C56F7_7267_F964_41CF_BC0E945CA4A4",
  "this.overlay_61261450_7266_38BC_41A3_A30754A5FFAA",
  "this.overlay_61F80F4C_7266_C8AB_41D1_283E6EB25B36",
  "this.overlay_63A3EC2B_7266_C8EC_41B1_5B7CF7B9E336",
  "this.overlay_60568771_7266_C77C_41D1_8ED950A808CB"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 145.2,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_573E6350_725A_78BC_41D2_7B638E01D4D6",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -128.32,
   "backwardYaw": 138.26,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF"
  },
  {
   "yaw": 56.45,
   "backwardYaw": -19.81,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_636DC44B_7235_5880_41C4_25D4FF9129E7"
  }
 ],
 "label": "IMG_20250803_190144_00_076",
 "id": "panorama_6229BE2B_7235_4881_41A0_AD917530F367",
 "class": "Panorama",
 "overlays": [
  "this.overlay_639EADAF_723D_CB80_41D1_11DACA04422A",
  "this.overlay_60ECD72A_723D_3883_41D8_16A0EFCC7BC1"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -147.57,
   "backwardYaw": 149.98,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8"
  },
  {
   "yaw": 162.57,
   "backwardYaw": 150.16,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40"
  },
  {
   "yaw": -176.55,
   "backwardYaw": 119.3,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C"
  },
  {
   "yaw": -127.66,
   "backwardYaw": -64.78,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407"
  }
 ],
 "label": "IMG_20250803_192645_00_103",
 "id": "panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8",
 "class": "Panorama",
 "overlays": [
  "this.overlay_69CA5994_7279_CBA4_41DB_503ECEC34B95",
  "this.overlay_6E715A0A_7279_C8AC_41AE_149ECDBD6939",
  "this.overlay_6E034677_727A_3964_41D6_0A9432FB99AA",
  "this.overlay_6C10586F_7266_4964_41D7_B02C461328F6",
  "this.overlay_53A48743_726A_589C_41A7_8746205B4139",
  "this.popup_53CA272F_726A_58E4_41C8_C72ED8383E67"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 34.69,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57149366_725A_7F64_41D1_A64C1F4F902C",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -137.08,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_578D93AF_725A_7FE5_41CC_FA536539F522",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -156.54,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5700036B_725A_7F6C_41D3_BB140CE71E48",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 94.72,
   "backwardYaw": -38.28,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA"
  },
  {
   "yaw": 94.72,
   "backwardYaw": -38.28,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA"
  },
  {
   "yaw": 10.9,
   "backwardYaw": -81.62,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_608A6E39_723D_4880_41B0_BD2E040B6489"
  }
 ],
 "label": "IMG_20250803_190803_00_085",
 "id": "panorama_629A4E97_720C_C980_41CE_BB64AC5A8636",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6060B776_723F_5880_41CD_6BB305BCCB68",
  "this.overlay_6197DCBE_723D_4980_41D4_9A8D180BF35D",
  "this.overlay_60EB19B9_723D_CB81_41DA_4B912DD3A15A"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -169.1,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57B73397_725A_7FA4_41D6_A928EF2CC5A7",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -150.31,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5A01423F_725A_78E4_41D7_B93074323449",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -146.53,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5796A3A8_725A_7FEC_41D7_73C122A331D0",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 59.76,
   "backwardYaw": -57.63,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F"
  },
  {
   "yaw": 119.3,
   "backwardYaw": -176.55,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8"
  }
 ],
 "label": "IMG_20250803_192624_00_102",
 "id": "panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C",
 "class": "Panorama",
 "overlays": [
  "this.overlay_692FD65B_727E_38AC_41D3_F2DB926C50BF",
  "this.overlay_6E582579_727E_3B6C_41D3_00126FD77B4F"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -68.45,
   "backwardYaw": -157.93,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6"
  }
 ],
 "label": "IMG_20250803_192426_00_099",
 "id": "panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6BF66CA0_727E_C99B_41DB_ACBA3ECEB727"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -81.62,
   "backwardYaw": 10.9,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636"
  },
  {
   "yaw": 110.15,
   "backwardYaw": 60.05,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82"
  }
 ],
 "label": "IMG_20250803_190926_00_086",
 "id": "panorama_608A6E39_723D_4880_41B0_BD2E040B6489",
 "class": "Panorama",
 "overlays": [
  "this.overlay_605D2AEE_723C_C980_41D8_FFAA0FE830EA",
  "this.overlay_624B2F7F_725B_C764_41D6_9A8A2FD51E02"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "thumbnailUrl": "media/video_6BADBD6C_7266_4B64_41D1_780B357B8A60_t.jpg",
 "label": "AAAA.00000",
 "scaleMode": "fit_inside",
 "class": "Video",
 "width": 1080,
 "loop": false,
 "id": "video_6BADBD6C_7266_4B64_41D1_780B357B8A60",
 "height": 1080,
 "video": {
  "width": 1080,
  "height": 1080,
  "mp4Url": "media/video_6BADBD6C_7266_4B64_41D1_780B357B8A60.mp4",
  "class": "VideoResource"
 }
},
{
 "initialPosition": {
  "yaw": -66.7,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57CDF38C_725A_7FA4_41C7_CFDA076E78B3",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -60.72,
   "backwardYaw": 94.58,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_636DC44B_7235_5880_41C4_25D4FF9129E7"
  },
  {
   "yaw": 29.69,
   "backwardYaw": -45.96,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_62FD3A83_7233_4980_41D6_3B9260980532"
  }
 ],
 "label": "IMG_20250803_190250_00_078",
 "id": "panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25",
 "class": "Panorama",
 "overlays": [
  "this.overlay_633F8B4C_7235_4880_41D3_43939CB36329",
  "this.overlay_63BE3248_7235_5880_41D1_B21BB960DF91"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 160.19,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56FBD2E5_725A_7964_41C1_A25017DD0661",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -69.85,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_562342BD_725A_79E4_41D8_4CF0E91864E6",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -82.6,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_570B836B_725A_7F6C_41A7_E8A1C211C6FF",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -107.98,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57F4A377_725A_7F65_41AC_3E60BFDF08B3",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -11.62,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56895329_725A_78EC_41C6_BB3D495306DA",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -15.31,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56E422F6_725A_7964_41D5_5889DE7AE70D",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -159.2,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57A0E3A3_725A_7F9C_41B7_E82777E3A206",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -55.87,
   "backwardYaw": 134.89,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7D874237_721D_3880_41C7_BE57CE4D10F2"
  },
  {
   "yaw": 65.31,
   "backwardYaw": -7.21,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF"
  }
 ],
 "label": "IMG_20250803_190616_00_083",
 "id": "panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284",
 "class": "Panorama",
 "overlays": [
  "this.overlay_7D27DC23_721C_C880_41A1_89AFAD3A0AEC",
  "this.overlay_7D046AC4_721C_C980_41DB_27477087CA46"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB89584_725A_5B9B_41C2_43674DC79407_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "items": [
  {
   "media": "this.video_6BADBD6C_7266_4B64_41D1_780B357B8A60",
   "start": "this.MainViewerVideoPlayer.set('displayPlaybackBar', true); this.changeBackgroundWhilePlay(this.playList_5A4C0218_725A_78AB_41DB_377D3D2B3F23, 0, '#000000'); this.pauseGlobalAudiosWhilePlayItem(this.playList_5A4C0218_725A_78AB_41DB_377D3D2B3F23, 0)",
   "begin": "this.fixTogglePlayPauseButton(this.MainViewerVideoPlayer)",
   "player": "this.MainViewerVideoPlayer",
   "class": "VideoPlayListItem"
  }
 ],
 "id": "playList_5A4C0218_725A_78AB_41DB_377D3D2B3F23",
 "class": "PlayList"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 153.89,
   "backwardYaw": -17.04,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC"
  },
  {
   "yaw": -64.78,
   "backwardYaw": -127.66,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8"
  },
  {
   "yaw": 72.02,
   "backwardYaw": 53.8,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C"
  }
 ],
 "label": "IMG_20250803_192817_00_107",
 "id": "panorama_7CB89584_725A_5B9B_41C2_43674DC79407",
 "class": "Panorama",
 "overlays": [
  "this.overlay_52FD981A_7269_C8AF_4171_058D61298186",
  "this.overlay_52237C84_7269_C9A4_41C5_FB6805CAEC94",
  "this.overlay_521D79D0_726E_4BBB_41D0_6F026E3D971C"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -45.61,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_545EF3C4_725A_7FA5_41C9_3AFBA262E36D",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 141.72,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56BDD30C_725A_78A4_41BA_D73885F83CC0",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 32.43,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56DD62FC_725A_7964_41D9_CBAECC66DBBC",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 63.59,
   "backwardYaw": 154.53,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA"
  },
  {
   "yaw": -7.21,
   "backwardYaw": 65.31,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284"
  },
  {
   "yaw": 138.26,
   "backwardYaw": -128.32,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6229BE2B_7235_4881_41A0_AD917530F367"
  }
 ],
 "label": "IMG_20250803_185746_00_075",
 "id": "panorama_7DB7B07E_7214_D883_41D5_874846F792AF",
 "class": "Panorama",
 "overlays": [
  "this.overlay_7CF01450_7217_5880_41D4_CFE273AD0C89",
  "this.overlay_7CEED7E6_7217_C783_41CC_A2550B11C73C",
  "this.overlay_6267C4DD_7233_5981_41D2_87B3A045E0B7"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -113.62,
   "backwardYaw": 23.46,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_62FD3A83_7233_4980_41D6_3B9260980532"
  }
 ],
 "label": "IMG_20250803_190404_00_080",
 "id": "panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F",
 "class": "Panorama",
 "overlays": [
  "this.overlay_62C8CA6F_7237_4880_41A0_12ED5623B5D8"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 172.79,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57E0737E_725A_7F67_41D2_DBB610EE959B",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7DB7B07E_7214_D883_41D5_874846F792AF_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 119.28,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56F292EB_725A_796C_41D8_1DB63BCC0D5B",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -125.83,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56C75307_725A_78A4_41C3_09A73CC5DA27",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "rotationY": 0,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "showEasing": "cubic_in",
 "showDuration": 500,
 "id": "popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73",
 "rotationX": 0,
 "rotationZ": 0,
 "class": "PopupPanoramaOverlay",
 "hideDuration": 500,
 "hideEasing": "cubic_out",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73_0_2.png",
    "width": 891,
    "height": 1024,
    "class": "ImageResourceLevel"
   }
  ]
 },
 "pitch": 5.16,
 "yaw": 2.55,
 "hfov": 20.19
},
{
 "initialPosition": {
  "yaw": 51.68,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5769D33A_725A_78EF_41AA_DA0A826BABFF",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 150.51,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5752A345_725A_78A4_41D2_B56398CC7E8E",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -123.55,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56ECC2F0_725A_797C_41C9_7BE6D2AEFD98",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 66.38,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5AF7F249_725A_78AC_4181_94D7D8D0575C",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -45.11,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57EA437C_725A_7F64_41D6_4D47CDB1BCA9",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -29.49,
   "backwardYaw": 116.72,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F"
  },
  {
   "yaw": 60.05,
   "backwardYaw": 110.15,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_608A6E39_723D_4880_41B0_BD2E040B6489"
  }
 ],
 "label": "IMG_20250803_191857_00_092",
 "id": "panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6365A2A5_7266_59E5_41B8_6CC2E1B9C0E6",
  "this.overlay_638EE1BF_7266_5BE4_41A7_2FA9C5047B0C"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 11.12,
   "backwardYaw": 106.36,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6"
  }
 ],
 "label": "IMG_20250803_192507_00_100",
 "id": "panorama_7CB63328_725A_38EC_41B7_001CCEF4D047",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6B14F359_727E_58AC_41D3_59D9B62A8D90"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 150.16,
   "backwardYaw": 162.57,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8"
  },
  {
   "yaw": -145.31,
   "backwardYaw": 113.3,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3"
  },
  {
   "yaw": 54.17,
   "backwardYaw": -75.81,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28"
  }
 ],
 "label": "IMG_20250803_192714_00_104",
 "id": "panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6CC6DE37_726A_48E4_41C7_95B27E3127F6",
  "this.overlay_6D700969_726A_CB6C_41C4_912D8F279490",
  "this.overlay_6CC110F9_726A_396D_41D9_6DD974EEDC4E"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 134.39,
   "backwardYaw": 31.37,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA"
  },
  {
   "yaw": -45.96,
   "backwardYaw": 29.69,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25"
  },
  {
   "yaw": 23.46,
   "backwardYaw": -113.62,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F"
  }
 ],
 "label": "IMG_20250803_190328_00_079",
 "id": "panorama_62FD3A83_7233_4980_41D6_3B9260980532",
 "class": "Panorama",
 "overlays": [
  "this.overlay_62A1CEA2_7235_C980_41D8_E08103A4BB9D",
  "this.overlay_62DD5579_7235_3880_41C8_4F4AB30B91DB",
  "this.overlay_62D65DDA_7237_4B83_41D5_7EB3D522D60F"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "rotationY": 0,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "showEasing": "cubic_in",
 "showDuration": 500,
 "id": "popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6",
 "rotationX": 0,
 "rotationZ": 0,
 "class": "PopupPanoramaOverlay",
 "hideDuration": 500,
 "hideEasing": "cubic_out",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6_0_2.png",
    "width": 891,
    "height": 1024,
    "class": "ImageResourceLevel"
   }
  ]
 },
 "pitch": 22.47,
 "yaw": -116.46,
 "hfov": 9.94
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 94.58,
   "backwardYaw": -60.72,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25"
  },
  {
   "yaw": -19.81,
   "backwardYaw": 56.45,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6229BE2B_7235_4881_41A0_AD917530F367"
  }
 ],
 "label": "IMG_20250803_190219_00_077",
 "id": "panorama_636DC44B_7235_5880_41C4_25D4FF9129E7",
 "class": "Panorama",
 "overlays": [
  "this.overlay_634EB5C2_7233_7B83_41D0_EF90E3445861",
  "this.overlay_63E23CEB_7233_4981_41D3_ED1EE8FF5FF4"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_6F89DED2_7266_49BF_41D6_B3324159A583_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 98.38,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56A6B317_725A_78A4_41DB_02265BEE1424",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -116.41,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_578203B4_725A_7FFB_41AA_3CDC3D02E63C",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -75.81,
   "backwardYaw": 54.17,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40"
  }
 ],
 "label": "IMG_20250803_192731_00_105",
 "id": "panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6DDAF78E_726A_47A4_41D7_02BFB1A32BF7"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 33.81,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5447B3D0_725A_7FBC_41C6_51D7BCC1503E",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -142.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5438C3D5_725A_7FA4_41DA_977FA2FFC2CB",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -72.96,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57357355_725A_78A4_41BD_E8C05E55F3A9",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 111.55,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_542CC3DB_725A_7FAC_41C5_63BC5D4D9446",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "levels": [
  {
   "url": "media/popup_53CA272F_726A_58E4_41C8_C72ED8383E67_0_0.png",
   "width": 2350,
   "height": 2700,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_53CA272F_726A_58E4_41C8_C72ED8383E67_0_1.png",
   "width": 1782,
   "height": 2048,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_53CA272F_726A_58E4_41C8_C72ED8383E67_0_2.png",
   "width": 891,
   "height": 1024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_53CA272F_726A_58E4_41C8_C72ED8383E67_0_3.png",
   "width": 445,
   "height": 512,
   "class": "ImageResourceLevel"
  }
 ],
 "id": "ImageResource_55040CC4_725A_499B_418B_068DC63DEACC",
 "class": "ImageResource"
},
{
 "initialPosition": {
  "yaw": -171.62,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56D1A301_725A_789C_41D4_1AE507D0BF4B",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -25.47,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_577C432E_725A_78E4_41D4_B3724D54C0B6",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -120.24,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_574B134A_725A_78AC_41D3_F5DEF701DE0C",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 164.69,
   "backwardYaw": 33.47,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8"
  },
  {
   "yaw": -34.8,
   "backwardYaw": 42.92,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F"
  }
 ],
 "label": "IMG_20250803_192217_00_096",
 "id": "panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B",
 "class": "Panorama",
 "overlays": [
  "this.overlay_61BB4E10_726A_48BB_417F_8E4E6D9B817E",
  "this.overlay_6748AA54_726A_48A4_41C7_FE622EDA31A4"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -168.88,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5453D3CA_725A_7FAC_41C1_2B69166A2BE8",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "levels": [
  {
   "url": "media/popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73_0_0.png",
   "width": 2350,
   "height": 2700,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73_0_1.png",
   "width": 1782,
   "height": 2048,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73_0_2.png",
   "width": 891,
   "height": 1024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73_0_3.png",
   "width": 445,
   "height": 512,
   "class": "ImageResourceLevel"
  }
 ],
 "id": "ImageResource_51339492_726A_59BC_4191_F04BDD3ECBD1",
 "class": "ImageResource"
},
{
 "levels": [
  {
   "url": "media/popup_5135215C_726E_58A4_41D6_37BAD530ABFE_0_0.png",
   "width": 2350,
   "height": 2700,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_5135215C_726E_58A4_41D6_37BAD530ABFE_0_1.png",
   "width": 1782,
   "height": 2048,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_5135215C_726E_58A4_41D6_37BAD530ABFE_0_2.png",
   "width": 891,
   "height": 1024,
   "class": "ImageResourceLevel"
  },
  {
   "url": "media/popup_5135215C_726E_58A4_41D6_37BAD530ABFE_0_3.png",
   "width": 445,
   "height": 512,
   "class": "ImageResourceLevel"
  }
 ],
 "id": "ImageResource_5132C492_726A_59BC_41C8_C48FD1AA7472",
 "class": "ImageResource"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 109.92,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_575FA33F_725A_78E4_41DB_5F5F905E29D6",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_608A6E39_723D_4880_41B0_BD2E040B6489_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 134.04,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5A174235_725A_78E4_41DC_89FE1A3A3918",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -126.2,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_540213EB_725A_7F6C_41D6_5E44B6EE61B3",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "touchControlMode": "drag_rotation",
 "gyroscopeVerticalDraggingEnabled": true,
 "mouseControlMode": "drag_acceleration",
 "id": "MainViewerPanoramaPlayer",
 "viewerArea": "this.MainViewer",
 "displayPlaybackBar": true,
 "class": "PanoramaPlayer"
},
{
 "initialPosition": {
  "yaw": 122.37,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5AEAC249_725A_78AC_41C2_086312F571D6",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 88.68,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_572BC35A_725A_78AC_41D4_007F6068C8E6",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 33.47,
   "backwardYaw": 164.69,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B"
  }
 ],
 "label": "IMG_20250803_192247_00_097",
 "id": "panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6693BEF5_726A_4964_41BB_37086FEB92D8"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 37.87,
   "backwardYaw": 20.8,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6"
  }
 ],
 "label": "IMG_20250803_192540_00_101",
 "id": "panorama_7CB26B02_725A_489F_41D5_AC231FFE5342",
 "class": "Panorama",
 "overlays": [
  "this.overlay_565B12D8_7266_39AC_41C7_9D55DB872CA6"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": -17.04,
   "backwardYaw": 153.89,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407"
  }
 ],
 "label": "IMG_20250803_192905_00_109",
 "id": "panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC",
 "class": "Panorama",
 "overlays": [
  "this.overlay_53B89036_726E_38E4_41DA_AA5E9AC50038"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -114.69,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5772C334_725A_78E4_41DB_B58F308A37F2",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 61.79,
   "backwardYaw": -91.32,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636"
  },
  {
   "yaw": 134.89,
   "backwardYaw": -55.87,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284"
  }
 ],
 "label": "IMG_20250803_190540_00_082",
 "id": "panorama_7D874237_721D_3880_41C7_BE57CE4D10F2",
 "class": "Panorama",
 "overlays": [
  "this.overlay_7DA58D0F_721D_4880_41DC_04FEBBE6AE27",
  "this.overlay_621985BF_721D_7B81_41B8_451C1BE5E798",
  "this.overlay_7DDFAE28_720F_C88F_41B0_39A32A69DDCB"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 113.3,
   "backwardYaw": -145.31,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40"
  }
 ],
 "label": "IMG_20250803_192752_00_106",
 "id": "panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6DECA1FF_726A_DB65_41BE_CD184B7432C7"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": -85.42,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5A1E122B_725A_78EC_41C2_DB69CFA95942",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -119.95,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_57ADE39D_725A_7FA4_41C8_1E90A80FE22B",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 162.96,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_541E73E0_725A_7F9C_41BD_D7D11B716B99",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "hfovMax": 130,
 "adjacentPanoramas": [
  {
   "yaw": 8.38,
   "backwardYaw": 97.4,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8"
  }
 ],
 "label": "IMG_20250803_191240_00_088",
 "id": "panorama_6F89DED2_7266_49BF_41D6_B3324159A583",
 "class": "Panorama",
 "overlays": [
  "this.overlay_517572F3_726A_797C_41AC_6553F5DDDA34"
 ],
 "vfov": 180,
 "pitch": 0,
 "partial": false,
 "thumbnailUrl": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_t.jpg",
 "frames": [
  {
   "front": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/f/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/f/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/f/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/f/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "top": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/u/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/u/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/u/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/u/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "right": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/r/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/r/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/r/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/r/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "thumbnailUrl": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_t.jpg",
   "back": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/b/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/b/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/b/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/b/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "bottom": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/d/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/d/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/d/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/d/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "left": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/l/0/{row}_{column}.jpg",
      "rowCount": 8,
      "tags": "ondemand",
      "height": 4096,
      "width": 4096,
      "colCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/l/1/{row}_{column}.jpg",
      "rowCount": 4,
      "tags": "ondemand",
      "height": 2048,
      "width": 2048,
      "colCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/l/2/{row}_{column}.jpg",
      "rowCount": 2,
      "tags": "ondemand",
      "height": 1024,
      "width": 1024,
      "colCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_0/l/3/{row}_{column}.jpg",
      "rowCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "height": 512,
      "width": 512,
      "colCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ]
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "hfov": 360
},
{
 "initialPosition": {
  "yaw": 115.22,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_560492DA_725A_79AF_41D2_E2D53D5DEC12",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -26.11,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_561A82C4_725A_799B_41D8_3F406D32B5AB",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 141.72,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_56B02312_725A_78BC_41B2_E62E1803F5CC",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_6229BE2B_7235_4881_41A0_AD917530F367_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "id": "MainViewerVideoPlayer",
 "viewerArea": "this.MainViewer",
 "displayPlaybackBar": true,
 "class": "VideoPlayer"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_62FD3A83_7233_4980_41D6_3B9260980532_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -30.02,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "camera_5617B2C9_725A_79AC_41D3_D22698D42B15",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "rotationY": 0,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "popupMaxHeight": "95%",
 "showEasing": "cubic_in",
 "showDuration": 500,
 "id": "popup_5135215C_726E_58A4_41D6_37BAD530ABFE",
 "rotationX": 0,
 "rotationZ": 0,
 "class": "PopupPanoramaOverlay",
 "hideDuration": 500,
 "hideEasing": "cubic_out",
 "image": {
  "class": "ImageResource",
  "levels": [
   {
    "url": "media/popup_5135215C_726E_58A4_41D6_37BAD530ABFE_0_2.png",
    "width": 891,
    "height": 1024,
    "class": "ImageResourceLevel"
   }
  ]
 },
 "pitch": 3.09,
 "yaw": 104.72,
 "hfov": 10.75
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "movements": [
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_in",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 323,
    "easing": "linear",
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "yawSpeed": 7.96,
    "yawDelta": 18.5,
    "easing": "cubic_out",
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "id": "panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_camera",
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera"
},
{
 "playbackBarLeft": 0,
 "data": {
  "name": "Main Viewer"
 },
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "progressBackgroundColorDirection": "vertical",
 "playbackBarBottom": 5,
 "progressBarBorderColor": "#000000",
 "id": "MainViewer",
 "progressBorderColor": "#000000",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "width": "100%",
 "toolTipOpacity": 1,
 "playbackBarHeadOpacity": 1,
 "toolTipBorderColor": "#767676",
 "toolTipFontSize": "1.11vmin",
 "toolTipShadowBlurRadius": 3,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipTextShadowColor": "#000000",
 "toolTipShadowSpread": 0,
 "minHeight": 50,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadShadowHorizontalLength": 0,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "toolTipPaddingBottom": 4,
 "toolTipTextShadowBlurRadius": 3,
 "paddingLeft": 0,
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadWidth": 6,
 "toolTipFontWeight": "normal",
 "minWidth": 100,
 "playbackBarHeight": 10,
 "toolTipShadowColor": "#333333",
 "playbackBarRight": 0,
 "progressBarBorderSize": 0,
 "transitionDuration": 500,
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "playbackBarProgressBorderSize": 0,
 "borderSize": 0,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipShadowOpacity": 1,
 "playbackBarBorderRadius": 0,
 "height": "100%",
 "toolTipShadowHorizontalLength": 0,
 "toolTipFontStyle": "normal",
 "playbackBarProgressBorderColor": "#000000",
 "toolTipShadowVerticalLength": 0,
 "playbackBarHeadBorderRadius": 0,
 "playbackBarHeadBorderColor": "#000000",
 "toolTipFontFamily": "Arial",
 "shadow": false,
 "propagateClick": false,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "toolTipTextShadowOpacity": 0,
 "playbackBarBorderSize": 0,
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarBackgroundOpacity": 1,
 "class": "ViewerArea",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "toolTipBackgroundColor": "#F6F6F6",
 "playbackBarHeadShadowColor": "#000000",
 "vrPointerSelectionTime": 2000,
 "paddingRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "toolTipFontColor": "#606060",
 "transitionMode": "blending",
 "progressBarBackgroundColorDirection": "vertical",
 "displayTooltipInTouchScreens": true,
 "progressRight": 0,
 "progressHeight": 10,
 "playbackBarHeadShadow": true,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "progressBottom": 0,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipPaddingRight": 6,
 "progressBarOpacity": 1,
 "vrPointerColor": "#FFFFFF",
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "toolTipBorderSize": 1,
 "toolTipDisplayTime": 600,
 "progressBorderSize": 0,
 "paddingBottom": 0,
 "paddingTop": 0,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "playbackBarBorderColor": "#FFFFFF",
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "playbackBarHeadHeight": 15,
 "playbackBarHeadShadowBlurRadius": 3,
 "progressBackgroundColorRatios": [
  0
 ]
},
{
 "id": "veilPopupPanorama",
 "left": 0,
 "class": "UIComponent",
 "right": 0,
 "paddingRight": 0,
 "backgroundColorDirection": "vertical",
 "minHeight": 0,
 "paddingLeft": 0,
 "top": 0,
 "bottom": 0,
 "minWidth": 0,
 "backgroundColor": [
  "#000000"
 ],
 "borderSize": 0,
 "backgroundOpacity": 0.55,
 "paddingBottom": 0,
 "paddingTop": 0,
 "shadow": false,
 "borderRadius": 0,
 "visible": false,
 "showEffect": {
  "easing": "cubic_in_out",
  "class": "FadeInEffect",
  "duration": 350
 },
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "data": {
  "name": "UIComponent46418"
 }
},
{
 "id": "zoomImagePopupPanorama",
 "left": 0,
 "class": "ZoomImage",
 "right": 0,
 "paddingRight": 0,
 "backgroundColorDirection": "vertical",
 "minHeight": 0,
 "paddingLeft": 0,
 "top": 0,
 "bottom": 0,
 "minWidth": 0,
 "backgroundColor": [],
 "borderSize": 0,
 "backgroundOpacity": 1,
 "paddingBottom": 0,
 "paddingTop": 0,
 "scaleMode": "custom",
 "shadow": false,
 "borderRadius": 0,
 "visible": false,
 "backgroundColorRatios": [],
 "propagateClick": false,
 "data": {
  "name": "ZoomImage46419"
 }
},
{
 "textDecoration": "none",
 "data": {
  "name": "CloseButton46420"
 },
 "id": "closeButtonPopupPanorama",
 "iconWidth": 20,
 "class": "CloseButton",
 "fontFamily": "Arial",
 "right": 10,
 "shadowColor": "#000000",
 "paddingRight": 5,
 "iconHeight": 20,
 "minHeight": 0,
 "iconLineWidth": 5,
 "verticalAlign": "middle",
 "fontColor": "#FFFFFF",
 "paddingLeft": 5,
 "top": 10,
 "borderColor": "#000000",
 "iconColor": "#000000",
 "backgroundColorDirection": "vertical",
 "pressedIconColor": "#888888",
 "iconBeforeLabel": true,
 "minWidth": 0,
 "mode": "push",
 "backgroundColor": [
  "#DDDDDD",
  "#EEEEEE",
  "#FFFFFF"
 ],
 "label": "",
 "borderSize": 0,
 "backgroundOpacity": 0.3,
 "horizontalAlign": "center",
 "shadowSpread": 1,
 "paddingBottom": 5,
 "fontSize": "1.29vmin",
 "fontStyle": "normal",
 "gap": 5,
 "paddingTop": 5,
 "shadowBlurRadius": 6,
 "rollOverIconColor": "#666666",
 "shadow": false,
 "borderRadius": 0,
 "visible": false,
 "showEffect": {
  "easing": "cubic_in_out",
  "class": "FadeInEffect",
  "duration": 350
 },
 "layout": "horizontal",
 "backgroundColorRatios": [
  0,
  0.1,
  1
 ],
 "propagateClick": false,
 "cursor": "hand",
 "fontWeight": "normal"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_50C7318C_726A_3BA4_41DC_90EC5EF350B6, {'pressedIconColor':'#888888','rollOverIconColor':'#666666','pressedBackgroundColorDirection':'vertical','rollOverBackgroundOpacity':0.27,'iconLineWidth':5,'rollOverBackgroundColorDirection':'vertical','pressedIconHeight':20,'rollOverIconLineWidth':5,'iconHeight':20,'rollOverIconWidth':20,'borderSize':0,'backgroundOpacity':0.27,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingBottom':5,'rollOverBorderColor':'#000000','pressedIconLineWidth':5,'rollOverIconHeight':20,'paddingRight':5,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconWidth':20,'iconColor':'#000000','pressedBackgroundOpacity':0.27,'backgroundColorDirection':'vertical','pressedBorderSize':0,'paddingTop':5,'iconWidth':20,'paddingLeft':5,'rollOverBorderSize':0,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000','borderColor':'#000000'}, this.ImageResource_576F86F5_7259_D964_41C7_0D18DE3A402E, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 13.74,
   "yaw": -116.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 22.47,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Info Red 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5142C48D_726A_59A5_41D5_E736D68C59BC",
   "pitch": 22.47,
   "yaw": -116.46,
   "hfov": 13.74,
   "distance": 100
  }
 ],
 "id": "overlay_50BD4196_726A_3BA7_41D9_AA9DA9776052",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8, this.camera_56DD62FC_725A_7964_41D9_CBAECC66DBBC); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 27.24,
   "yaw": 149.98,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -27.22,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5142248D_726A_59A5_41C5_9F212CD4EE7C",
   "pitch": -27.22,
   "yaw": 149.98,
   "hfov": 27.24,
   "distance": 100
  }
 ],
 "id": "overlay_500C5FDA_726B_C7AC_41A3_46FB723507E4",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6F89DED2_7266_49BF_41D6_B3324159A583, this.camera_56D1A301_725A_789C_41D4_1AE507D0BF4B); this.mainPlayList.set('selectedIndex', 29)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 29.14,
   "yaw": 97.4,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_1_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -18,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5142048D_726A_59A5_418D_0E09CAC7FD6B",
   "pitch": -18,
   "yaw": 97.4,
   "hfov": 29.14,
   "distance": 100
  }
 ],
 "id": "overlay_509E564E_726B_D8A7_41B8_39770853B4A6",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407, this.camera_57F4A377_725A_7F65_41AC_3E60BFDF08B3); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 23.97,
   "yaw": 53.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 8.93,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5143548D_726A_59A5_41D8_817EC27741F8",
   "pitch": 8.93,
   "yaw": 53.8,
   "hfov": 23.97,
   "distance": 100
  }
 ],
 "id": "overlay_53C3BA02_726E_489C_418F_3711741D8850",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_5135215C_726E_58A4_41D6_37BAD530ABFE, {'pressedIconColor':'#888888','rollOverIconColor':'#666666','pressedBackgroundColorDirection':'vertical','rollOverBackgroundOpacity':0.27,'iconLineWidth':5,'rollOverBackgroundColorDirection':'vertical','pressedIconHeight':20,'rollOverIconLineWidth':5,'iconHeight':20,'rollOverIconWidth':20,'borderSize':0,'backgroundOpacity':0.27,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingBottom':5,'rollOverBorderColor':'#000000','pressedIconLineWidth':5,'rollOverIconHeight':20,'paddingRight':5,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconWidth':20,'iconColor':'#000000','pressedBackgroundOpacity':0.27,'backgroundColorDirection':'vertical','pressedBorderSize':0,'paddingTop':5,'iconWidth':20,'paddingLeft':5,'rollOverBorderSize':0,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000','borderColor':'#000000'}, this.ImageResource_5132C492_726A_59BC_41C8_C48FD1AA7472, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 14.85,
   "yaw": 104.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 3.09,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Info Red 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5142A48D_726A_59A5_418F_3F3588F14E00",
   "pitch": 3.09,
   "yaw": 104.72,
   "hfov": 14.85,
   "distance": 100
  }
 ],
 "id": "overlay_50073AF0_726E_C97B_41C3_E706A9E05006",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF, this.camera_578203B4_725A_7FFB_41AA_3CDC3D02E63C); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.72,
   "yaw": 154.53,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -11.53,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6274D3A3_7215_DF81_41DB_14EE017ACD37",
   "pitch": -11.53,
   "yaw": 154.53,
   "hfov": 9.72,
   "distance": 100
  }
 ],
 "id": "overlay_7C919790_7215_C780_41CD_A254CB3D8A59",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_62FD3A83_7233_4980_41D6_3B9260980532, this.camera_545EF3C4_725A_7FA5_41C9_3AFBA262E36D); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.78,
   "yaw": 31.37,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -9.68,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D23FB22_725B_C89F_41C1_9C4C39FC1F91",
   "pitch": -9.68,
   "yaw": 31.37,
   "hfov": 9.78,
   "distance": 100
  }
 ],
 "id": "overlay_621FC542_720D_3880_41D3_8499B8E4D0A7",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636, this.camera_546A73BF_725A_7FE4_41C2_7119583623EB); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.65,
   "yaw": -38.28,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -13.6,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D239B22_725B_C89F_41D9_BE5013D279EE",
   "pitch": -13.6,
   "yaw": -38.28,
   "hfov": 9.65,
   "distance": 100
  }
 ],
 "id": "overlay_62458EE0_720D_C980_417C_243FCE8CA590",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7D874237_721D_3880_41C7_BE57CE4D10F2, this.camera_5476B3BA_725A_7FEF_41C8_E5052FC89E4E); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 9.76,
   "yaw": -91.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0_HS_3_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -10.6,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D233B22_725B_C89F_419F_DDEE1D00CD04",
   "pitch": -10.6,
   "yaw": -91.32,
   "hfov": 9.76,
   "distance": 100
  }
 ],
 "id": "overlay_62A43472_720D_D880_41C2_6ECDB96E563D",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F, this.camera_56895329_725A_78EC_41C6_BB3D495306DA); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 21.96,
   "yaw": 107.04,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -19.22,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6CE97D_726A_4B64_41C8_DCFAA5775229",
   "pitch": -19.22,
   "yaw": 107.04,
   "hfov": 21.96,
   "distance": 100
  }
 ],
 "id": "overlay_612E2927_726A_C8E4_41D6_78504F738893",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_687FAD6A_727A_CB6F_41D6_5F774D5CED73, {'pressedIconColor':'#888888','rollOverIconColor':'#666666','pressedBackgroundColorDirection':'vertical','rollOverBackgroundOpacity':0.3,'iconLineWidth':5,'rollOverBackgroundColorDirection':'vertical','pressedIconHeight':20,'rollOverIconLineWidth':5,'iconHeight':20,'rollOverIconWidth':20,'borderSize':0,'backgroundOpacity':0.3,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingBottom':5,'rollOverBorderColor':'#000000','pressedIconLineWidth':5,'rollOverIconHeight':20,'paddingRight':5,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconWidth':20,'iconColor':'#000000','pressedBackgroundOpacity':0.3,'backgroundColorDirection':'vertical','pressedBorderSize':0,'paddingTop':5,'iconWidth':20,'paddingLeft':5,'rollOverBorderSize':0,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000','borderColor':'#000000'}, this.ImageResource_51339492_726A_59BC_4191_F04BDD3ECBD1, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 45.58,
   "yaw": 2.55,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0_HS_3_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 5.16,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Info Red 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51463488_726A_59AC_41C9_20016EFAA4EA",
   "pitch": 5.16,
   "yaw": 2.55,
   "hfov": 45.58,
   "distance": 100
  }
 ],
 "id": "overlay_6B4A944C_727A_D8A4_41DB_45DF1BD5EDBC",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB26B02_725A_489F_41D5_AC231FFE5342, this.camera_5438C3D5_725A_7FA4_41DA_977FA2FFC2CB); this.mainPlayList.set('selectedIndex', 19)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.02,
   "yaw": 20.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 10.53,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6B197D_726A_4B64_41B3_668566D5CA30",
   "pitch": 10.53,
   "yaw": 20.8,
   "hfov": 22.02,
   "distance": 100
  }
 ],
 "id": "overlay_67137FD4_726A_C7BB_41D7_FEE5CD78206F",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB63328_725A_38EC_41B7_001CCEF4D047, this.camera_5453D3CA_725A_7FAC_41C1_2B69166A2BE8); this.mainPlayList.set('selectedIndex', 18)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.14,
   "yaw": 106.36,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_1_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 8.69,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6B497D_726A_4B64_41CC_B44EAF87379B",
   "pitch": 8.69,
   "yaw": 106.36,
   "hfov": 22.14,
   "distance": 100
  }
 ],
 "id": "overlay_67E84D78_726A_4B6B_41A1_47E3A9A1BC94",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F, this.camera_542CC3DB_725A_7FAC_41C5_63BC5D4D9446); this.mainPlayList.set('selectedIndex', 17)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.29,
   "yaw": -157.93,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_1_HS_2_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 5.46,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6BB97D_726A_4B64_41D8_FC6F6DACF018",
   "pitch": 5.46,
   "yaw": -157.93,
   "hfov": 22.29,
   "distance": 100
  }
 ],
 "id": "overlay_67C715CE_726A_7BA7_41D7_6912197A4F58",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F, this.camera_5447B3D0_725A_7FBC_41C6_51D7BCC1503E); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 20.62,
   "yaw": -70.08,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0_HS_3_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -27.52,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_59A2575C_7266_58AB_41D1_EB111019DFA1",
   "pitch": -27.52,
   "yaw": -70.08,
   "hfov": 20.62,
   "distance": 100
  }
 ],
 "id": "overlay_51A36887_7266_49A4_41DB_F9F762F650A4",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C, this.camera_574B134A_725A_78AC_41D3_F5DEF701DE0C); this.mainPlayList.set('selectedIndex', 20)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 23.02,
   "yaw": -57.63,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -8.15,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6F397D_726A_4B64_41D6_6045975FD17E",
   "pitch": -8.15,
   "yaw": -57.63,
   "hfov": 23.02,
   "distance": 100
  }
 ],
 "id": "overlay_639C56F7_7267_F964_41CF_BC0E945CA4A4",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B, this.camera_573E6350_725A_78BC_41D2_7B638E01D4D6); this.mainPlayList.set('selectedIndex', 14)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 20.62,
   "yaw": 42.92,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -27.52,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6F997D_726A_4B64_41C6_BA733DA44192",
   "pitch": -27.52,
   "yaw": 42.92,
   "hfov": 20.62,
   "distance": 100
  }
 ],
 "id": "overlay_61261450_7266_38BC_41A3_A30754A5FFAA",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82, this.camera_5752A345_725A_78A4_41D2_B56398CC7E8E); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 21.12,
   "yaw": 116.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -24.76,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6FE97D_726A_4B64_41BB_E094B69F0F89",
   "pitch": -24.76,
   "yaw": 116.72,
   "hfov": 21.12,
   "distance": 100
  }
 ],
 "id": "overlay_61F80F4C_7266_C8AB_41D1_283E6EB25B36",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D, this.camera_57357355_725A_78A4_41BD_E8C05E55F3A9); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 21.83,
   "yaw": 168.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_3_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -20.14,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6C597D_726A_4B64_4184_382A9D8CED26",
   "pitch": -20.14,
   "yaw": 168.38,
   "hfov": 21.83,
   "distance": 100
  }
 ],
 "id": "overlay_63A3EC2B_7266_C8EC_41B1_5B7CF7B9E336",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6, this.camera_575FA33F_725A_78E4_41DB_5F5F905E29D6); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 21.83,
   "yaw": -146.19,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_4_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -20.14,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6C897D_726A_4B64_41A4_724D31DA6344",
   "pitch": -20.14,
   "yaw": -146.19,
   "hfov": 21.83,
   "distance": 100
  }
 ],
 "id": "overlay_60568771_7266_C77C_41D1_8ED950A808CB",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF, this.camera_56FEC2DF_725A_79A4_41C5_B7A75736F661); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 13.03,
   "yaw": -128.32,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -8.04,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D245B2C_725B_C8EB_41B7_7FDCB79085A0",
   "pitch": -8.04,
   "yaw": -128.32,
   "hfov": 13.03,
   "distance": 100
  }
 ],
 "id": "overlay_639EADAF_723D_CB80_41D1_11DACA04422A",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_636DC44B_7235_5880_41C4_25D4FF9129E7, this.camera_56FBD2E5_725A_7964_41C1_A25017DD0661); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.29,
   "yaw": 56.45,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -13.62,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D25EB2C_725B_C8EB_41BA_7EF13C9B1EC2",
   "pitch": -13.62,
   "yaw": 56.45,
   "hfov": 22.29,
   "distance": 100
  }
 ],
 "id": "overlay_60ECD72A_723D_3883_41D8_16A0EFCC7BC1",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40, this.camera_5611B2CF_725A_79A4_41BF_59E1C452A093); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 24.94,
   "yaw": 162.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -21.23,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5144E488_726A_59AC_41CA_6801162823FE",
   "pitch": -21.23,
   "yaw": 162.57,
   "hfov": 24.94,
   "distance": 100
  }
 ],
 "id": "overlay_69CA5994_7279_CBA4_41DB_503ECEC34B95",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C, this.camera_560D72D4_725A_79A4_41D0_625A61627580); this.mainPlayList.set('selectedIndex', 20)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 28.22,
   "yaw": -176.55,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -25.2,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5144C488_726A_59AC_41D4_0665D2E1029F",
   "pitch": -25.2,
   "yaw": -176.55,
   "hfov": 28.22,
   "distance": 100
  }
 ],
 "id": "overlay_6E715A0A_7279_C8AC_41AE_149ECDBD6939",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407, this.camera_560492DA_725A_79AF_41D2_E2D53D5DEC12); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 25.58,
   "yaw": -127.66,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -25.84,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51442488_726A_59AC_41B9_89688D37F4D1",
   "pitch": -25.84,
   "yaw": -127.66,
   "hfov": 25.58,
   "distance": 100
  }
 ],
 "id": "overlay_6E034677_727A_3964_41D6_0A9432FB99AA",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8, this.camera_5617B2C9_725A_79AC_41D3_D22698D42B15); this.mainPlayList.set('selectedIndex', 28)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 20.38,
   "yaw": -147.57,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_3_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 0.88,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Arrow 03"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5144C488_726A_59AC_41D3_D14E0A3FDABA",
   "pitch": 0.88,
   "yaw": -147.57,
   "hfov": 20.38,
   "distance": 100
  }
 ],
 "id": "overlay_6C10586F_7266_4964_41D7_B02C461328F6",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.showPopupPanoramaOverlay(this.popup_53CA272F_726A_58E4_41C8_C72ED8383E67, {'pressedIconColor':'#888888','rollOverIconColor':'#666666','pressedBackgroundColorDirection':'vertical','rollOverBackgroundOpacity':0.21,'iconLineWidth':5,'rollOverBackgroundColorDirection':'vertical','pressedIconHeight':20,'rollOverIconLineWidth':5,'iconHeight':20,'rollOverIconWidth':20,'borderSize':0,'backgroundOpacity':0.21,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'paddingBottom':5,'rollOverBorderColor':'#000000','pressedIconLineWidth':5,'rollOverIconHeight':20,'paddingRight':5,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconWidth':20,'iconColor':'#000000','pressedBackgroundOpacity':0.21,'backgroundColorDirection':'vertical','pressedBorderSize':0,'paddingTop':5,'iconWidth':20,'paddingLeft':5,'rollOverBorderSize':0,'backgroundColorRatios':[0,0.09803921568627451,1],'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedBorderColor':'#000000','borderColor':'#000000'}, this.ImageResource_55040CC4_725A_499B_418B_068DC63DEACC, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 14.85,
   "yaw": 129.62,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_4_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 2.64,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Info Red 01"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51441488_726A_59AC_41D3_214540A3FC0F",
   "pitch": 2.64,
   "yaw": 129.62,
   "hfov": 14.85,
   "distance": 100
  }
 ],
 "id": "overlay_53A48743_726A_589C_41A7_8746205B4139",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA, this.camera_56BDD30C_725A_78A4_41BA_D73885F83CC0); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.56,
   "yaw": 94.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -12.81,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D264B2C_725B_C8EB_41CF_12C86F1132E8",
   "pitch": -12.81,
   "yaw": 94.72,
   "hfov": 16.56,
   "distance": 100
  }
 ],
 "id": "overlay_6060B776_723F_5880_41CD_6BB305BCCB68",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_608A6E39_723D_4880_41B0_BD2E040B6489, this.camera_56A6B317_725A_78A4_41DB_02265BEE1424); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 23.46,
   "yaw": 10.9,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -13.96,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D27EB2C_725B_C8EB_41A9_B560BC7E1650",
   "pitch": -13.96,
   "yaw": 10.9,
   "hfov": 23.46,
   "distance": 100
  }
 ],
 "id": "overlay_6197DCBE_723D_4980_41D4_9A8D180BF35D",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA, this.camera_56B02312_725A_78BC_41B2_E62E1803F5CC); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.56,
   "yaw": 94.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_1_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -12.81,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D27BB2C_725B_C8EB_41D1_39CAFF080D66",
   "pitch": -12.81,
   "yaw": 94.72,
   "hfov": 16.56,
   "distance": 100
  }
 ],
 "id": "overlay_60EB19B9_723D_CB81_41DA_4B912DD3A15A",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F, this.camera_5AEAC249_725A_78AC_41C2_086312F571D6); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 14.51,
   "yaw": 59.76,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -40.23,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5144B488_726A_59AC_41C7_564BF34B4BE3",
   "pitch": -40.23,
   "yaw": 59.76,
   "hfov": 14.51,
   "distance": 100
  }
 ],
 "id": "overlay_692FD65B_727E_38AC_41D3_F2DB926C50BF",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8, this.camera_5AE35253_725A_78BC_41C0_D000C076DD1D); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 30.63,
   "yaw": 119.3,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 0.45,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51449488_726A_59AC_41A3_AAA253C239FD",
   "pitch": 0.45,
   "yaw": 119.3,
   "hfov": 30.63,
   "distance": 100
  }
 ],
 "id": "overlay_6E582579_727E_3B6C_41D3_00126FD77B4F",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6, this.camera_56926323_725A_789C_41DC_681EDBD84540); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.39,
   "yaw": -68.45,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 0.85,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51452488_726A_59AC_41D9_E4855ABA8C42",
   "pitch": 0.85,
   "yaw": -68.45,
   "hfov": 22.39,
   "distance": 100
  }
 ],
 "id": "overlay_6BF66CA0_727E_C99B_41DB_ACBA3ECEB727",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_629A4E97_720C_C980_41CE_BB64AC5A8636, this.camera_57B73397_725A_7FA4_41D6_A928EF2CC5A7); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.1,
   "yaw": -81.62,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -22.91,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D252B2C_725B_C8EB_4188_55C211C88E92",
   "pitch": -22.91,
   "yaw": -81.62,
   "hfov": 22.1,
   "distance": 100
  }
 ],
 "id": "overlay_605D2AEE_723C_C980_41D8_FFAA0FE830EA",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82, this.camera_57ADE39D_725A_7FA4_41C8_1E90A80FE22B); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 11.31,
   "yaw": 110.15,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 2.65,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6E397D_726A_4B64_41CF_A87BD5784352",
   "pitch": 2.65,
   "yaw": 110.15,
   "hfov": 11.31,
   "distance": 100
  }
 ],
 "id": "overlay_624B2F7F_725B_C764_41D6_9A8A2FD51E02",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_636DC44B_7235_5880_41C4_25D4FF9129E7, this.camera_5A1E122B_725A_78EC_41C2_DB69CFA95942); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.39,
   "yaw": -60.72,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -15.12,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D258B2C_725B_C8EB_41D2_1D10C1D8FB12",
   "pitch": -15.12,
   "yaw": -60.72,
   "hfov": 16.39,
   "distance": 100
  }
 ],
 "id": "overlay_633F8B4C_7235_4880_41D3_43939CB36329",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_62FD3A83_7233_4980_41D6_3B9260980532, this.camera_5A174235_725A_78E4_41DC_89FE1A3A3918); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.16,
   "yaw": 29.69,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -17.88,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D255B2C_725B_C8EB_41C0_0368D5982E78",
   "pitch": -17.88,
   "yaw": 29.69,
   "hfov": 16.16,
   "distance": 100
  }
 ],
 "id": "overlay_63BE3248_7235_5880_41D1_B21BB960DF91",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7DB7B07E_7214_D883_41D5_874846F792AF, this.camera_57E0737E_725A_7F67_41D2_DBB610EE959B); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 13.67,
   "yaw": 65.31,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -9.07,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7CD242CE_721F_3980_41D5_B480FF2B9800",
   "pitch": -9.07,
   "yaw": 65.31,
   "hfov": 13.67,
   "distance": 100
  }
 ],
 "id": "overlay_7D27DC23_721C_C880_41A1_89AFAD3A0AEC",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7D874237_721D_3880_41C7_BE57CE4D10F2, this.camera_57EA437C_725A_7F64_41D6_4D47CDB1BCA9); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 13.59,
   "yaw": -55.87,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -11.08,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7CD282CE_721F_3980_41D1_037808BBA692",
   "pitch": -11.08,
   "yaw": -55.87,
   "hfov": 13.59,
   "distance": 100
  }
 ],
 "id": "overlay_7D046AC4_721C_C980_41DB_27477087CA46",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C, this.camera_540213EB_725A_7F6C_41D6_5E44B6EE61B3); this.mainPlayList.set('selectedIndex', 26)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 23.14,
   "yaw": 72.02,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 17.46,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51433488_726A_59AC_41D0_0B28719FE613",
   "pitch": 17.46,
   "yaw": 72.02,
   "hfov": 23.14,
   "distance": 100
  }
 ],
 "id": "overlay_52FD981A_7269_C8AF_4171_058D61298186",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC, this.camera_541E73E0_725A_7F9C_41BD_D7D11B716B99); this.mainPlayList.set('selectedIndex', 27)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 23.47,
   "yaw": 153.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 14.69,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51431488_726A_59AC_41CE_E88CBB05CA5C",
   "pitch": 14.69,
   "yaw": 153.89,
   "hfov": 23.47,
   "distance": 100
  }
 ],
 "id": "overlay_52237C84_7269_C9A4_41C5_FB6805CAEC94",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8, this.camera_541133E6_725A_7F67_41DB_FE8E46E7226D); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 27.02,
   "yaw": -64.78,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -27.46,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51437488_726A_59AC_41BE_D91FB2AE1D8E",
   "pitch": -27.46,
   "yaw": -64.78,
   "hfov": 27.02,
   "distance": 100
  }
 ],
 "id": "overlay_521D79D0_726E_4BBB_41D0_6F026E3D971C",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA, this.camera_577C432E_725A_78E4_41D4_B3724D54C0B6); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.57,
   "yaw": 63.59,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -12.67,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_627B03A3_7215_DF81_41D2_368E70DAE560",
   "pitch": -12.67,
   "yaw": 63.59,
   "hfov": 16.57,
   "distance": 100
  }
 ],
 "id": "overlay_7CF01450_7217_5880_41D4_CFE273AD0C89",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284, this.camera_5772C334_725A_78E4_41DB_B58F308A37F2); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.64,
   "yaw": -7.21,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -11.52,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_627BF3A3_7215_DF81_41CF_6612EE30724B",
   "pitch": -11.52,
   "yaw": -7.21,
   "hfov": 16.64,
   "distance": 100
  }
 ],
 "id": "overlay_7CEED7E6_7217_C783_41CC_A2550B11C73C",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6229BE2B_7235_4881_41A0_AD917530F367, this.camera_5769D33A_725A_78EF_41AA_DA0A826BABFF); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 10.79,
   "yaw": 138.26,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -7.24,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D203B22_725B_C89F_41CE_64045DD9FC41",
   "pitch": -7.24,
   "yaw": 138.26,
   "hfov": 10.79,
   "distance": 100
  }
 ],
 "id": "overlay_6267C4DD_7233_5981_41D2_87B3A045E0B7",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_62FD3A83_7233_4980_41D6_3B9260980532, this.camera_5700036B_725A_7F6C_41D3_BB140CE71E48); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 23.27,
   "yaw": -113.62,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -15.76,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7DDADB2C_725B_C8EB_41C0_EE3BE13D6A05",
   "pitch": -15.76,
   "yaw": -113.62,
   "hfov": 23.27,
   "distance": 100
  }
 ],
 "id": "overlay_62C8CA6F_7237_4880_41A0_12ED5623B5D8",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_608A6E39_723D_4880_41B0_BD2E040B6489, this.camera_562342BD_725A_79E4_41D8_4CF0E91864E6); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 14.42,
   "yaw": 60.05,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_1_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 4.11,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6E797D_726A_4B64_41A8_A9D67C1AF0A2",
   "pitch": 4.11,
   "yaw": 60.05,
   "hfov": 14.42,
   "distance": 100
  }
 ],
 "id": "overlay_6365A2A5_7266_59E5_41B8_6CC2E1B9C0E6",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F, this.camera_562692B4_725A_79E4_41CD_1555987B4E5E); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 21.38,
   "yaw": -29.49,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -23.14,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6ED97D_726A_4B64_41BF_E91FC99945E4",
   "pitch": -23.14,
   "yaw": -29.49,
   "hfov": 21.38,
   "distance": 100
  }
 ],
 "id": "overlay_638EE1BF_7266_5BE4_41A7_2FA9C5047B0C",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6, this.camera_569D831E_725A_78A7_41D9_BD310029C81B); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.32,
   "yaw": 11.12,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 4.77,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51450488_726A_59AC_41AE_196E51BBEE77",
   "pitch": 4.77,
   "yaw": 11.12,
   "hfov": 22.32,
   "distance": 100
  }
 ],
 "id": "overlay_6B14F359_727E_58AC_41D3_59D9B62A8D90",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28, this.camera_57C0D392_725A_7FBF_41D4_7BC436E27E63); this.mainPlayList.set('selectedIndex', 23)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 28.63,
   "yaw": 54.17,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 14.82,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51447488_726A_59AC_41C8_CF787C5399F6",
   "pitch": 14.82,
   "yaw": 54.17,
   "hfov": 28.63,
   "distance": 100
  }
 ],
 "id": "overlay_6CC6DE37_726A_48E4_41C7_95B27E3127F6",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3, this.camera_57CDF38C_725A_7FA4_41C7_CFDA076E78B3); this.mainPlayList.set('selectedIndex', 24)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 29.35,
   "yaw": -145.31,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 7.67,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51445488_726A_59AC_41D1_695B5C6563F8",
   "pitch": 7.67,
   "yaw": -145.31,
   "hfov": 29.35,
   "distance": 100
  }
 ],
 "id": "overlay_6D700969_726A_CB6C_41C4_912D8F279490",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8, this.camera_57D77387_725A_7FA5_41CE_4897C069A668); this.mainPlayList.set('selectedIndex', 21)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 21.94,
   "yaw": 150.16,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -23.86,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5143A488_726A_59AC_41D7_62011A04688A",
   "pitch": -23.86,
   "yaw": 150.16,
   "hfov": 21.94,
   "distance": 100
  }
 ],
 "id": "overlay_6CC110F9_726A_396D_41D9_6DD974EEDC4E",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA, this.camera_5A0A723F_725A_78E4_41DB_011F46EFFADE); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.72,
   "yaw": 134.39,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -10,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D275B2C_725B_C8EB_4108_A76BED776C00",
   "pitch": -10,
   "yaw": 134.39,
   "hfov": 16.72,
   "distance": 100
  }
 ],
 "id": "overlay_62A1CEA2_7235_C980_41D8_E08103A4BB9D",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25, this.camera_5A01423F_725A_78E4_41D7_B93074323449); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.52,
   "yaw": -45.96,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -13.46,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D24EB2C_725B_C8EB_41D2_461B6639D8D3",
   "pitch": -13.46,
   "yaw": -45.96,
   "hfov": 16.52,
   "distance": 100
  }
 ],
 "id": "overlay_62DD5579_7235_3880_41C8_4F4AB30B91DB",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F, this.camera_5AF7F249_725A_78AC_4181_94D7D8D0575C); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.34,
   "yaw": 23.46,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_1_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -15.76,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D248B2C_725B_C8EB_41D0_2B2A96E04FA2",
   "pitch": -15.76,
   "yaw": 23.46,
   "hfov": 16.34,
   "distance": 100
  }
 ],
 "id": "overlay_62D65DDA_7237_4B83_41D5_7EB3D522D60F",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25, this.camera_56F292EB_725A_796C_41D8_1DB63BCC0D5B); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.52,
   "yaw": 94.58,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -13.41,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7DDA7B2C_725B_C8EB_41C3_0714FD4AA8A3",
   "pitch": -13.41,
   "yaw": 94.58,
   "hfov": 16.52,
   "distance": 100
  }
 ],
 "id": "overlay_634EB5C2_7233_7B83_41D0_EF90E3445861",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6229BE2B_7235_4881_41A0_AD917530F367, this.camera_56ECC2F0_725A_797C_41C9_7BE6D2AEFD98); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.69,
   "yaw": -19.81,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -10.64,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7DDA1B2C_725B_C8EB_41D9_D1F92FBB4418",
   "pitch": -10.64,
   "yaw": -19.81,
   "hfov": 16.69,
   "distance": 100
  }
 ],
 "id": "overlay_63E23CEB_7233_4981_41D3_ED1EE8FF5FF4",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40, this.camera_56C75307_725A_78A4_41C3_09A73CC5DA27); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.78,
   "yaw": -75.81,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 6.18,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51438488_726A_59AC_41DC_00B10470D3DE",
   "pitch": 6.18,
   "yaw": -75.81,
   "hfov": 16.78,
   "distance": 100
  }
 ],
 "id": "overlay_6DDAF78E_726A_47A4_41D7_02BFB1A32BF7",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8, this.camera_5796A3A8_725A_7FEC_41D7_73C122A331D0); this.mainPlayList.set('selectedIndex', 15)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 20.67,
   "yaw": 164.69,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -27.29,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6DB97D_726A_4B64_41B3_2CC074A960AA",
   "pitch": -27.29,
   "yaw": 164.69,
   "hfov": 20.67,
   "distance": 100
  }
 ],
 "id": "overlay_61BB4E10_726A_48BB_417F_8E4E6D9B817E",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F, this.camera_578D93AF_725A_7FE5_41CC_FA536539F522); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 20.4,
   "yaw": -34.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -28.68,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6A297D_726A_4B64_41BE_26BA469E472A",
   "pitch": -28.68,
   "yaw": -34.8,
   "hfov": 20.4,
   "distance": 100
  }
 ],
 "id": "overlay_6748AA54_726A_48A4_41C7_FE622EDA31A4",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B, this.camera_56E422F6_725A_7964_41D5_5889DE7AE70D); this.mainPlayList.set('selectedIndex', 14)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.11,
   "yaw": 33.47,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -18.07,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B6A897D_726A_4B64_41CB_C0B160FDC4FE",
   "pitch": -18.07,
   "yaw": 33.47,
   "hfov": 22.11,
   "distance": 100
  }
 ],
 "id": "overlay_6693BEF5_726A_4964_41BB_37086FEB92D8",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6, this.camera_57A0E3A3_725A_7F9C_41B7_E82777E3A206); this.mainPlayList.set('selectedIndex', 16)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 22.28,
   "yaw": 37.87,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0_HS_1_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 5.69,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_51B2119A_7266_DBAC_417E_777EDB5110A1",
   "pitch": 5.69,
   "yaw": 37.87,
   "hfov": 22.28,
   "distance": 100
  }
 ],
 "id": "overlay_565B12D8_7266_39AC_41C7_9D55DB872CA6",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB89584_725A_5B9B_41C2_43674DC79407, this.camera_561A82C4_725A_799B_41D8_3F406D32B5AB); this.mainPlayList.set('selectedIndex', 25)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 11.7,
   "yaw": -17.04,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 2.88,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5142F48D_726A_59A5_41DA_49B3E1080DE6",
   "pitch": 2.88,
   "yaw": -17.04,
   "hfov": 11.7,
   "distance": 100
  }
 ],
 "id": "overlay_53B89036_726E_38E4_41DA_AA5E9AC50038",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284, this.camera_571E1360_725A_789C_41D2_02774C464B34); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.58,
   "yaw": 134.89,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -12.53,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7CD2C2CE_721F_3980_41D4_2F209C339196",
   "pitch": -12.53,
   "yaw": 134.89,
   "hfov": 16.58,
   "distance": 100
  }
 ],
 "id": "overlay_7DA58D0F_721D_4880_41DC_04FEBBE6AE27",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA, this.camera_572BC35A_725A_78AC_41D4_007F6068C8E6); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.69,
   "yaw": 61.79,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_1_HS_1_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -10.69,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7CD302CE_721F_3980_41D2_5C8C6AB621AE",
   "pitch": -10.69,
   "yaw": 61.79,
   "hfov": 16.69,
   "distance": 100
  }
 ],
 "id": "overlay_621985BF_721D_7B81_41B8_451C1BE5E798",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 15.24,
   "yaw": 19.8,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0_HS_2_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -15.26,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_7D268B2C_725B_C8EB_41CB_C734E9820DF8",
   "pitch": -15.26,
   "yaw": 19.8,
   "hfov": 15.24,
   "distance": 100
  }
 ],
 "id": "overlay_7DDFAE28_720F_C88F_41B0_39A32A69DDCB",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40, this.camera_57149366_725A_7F64_41D1_A64C1F4F902C); this.mainPlayList.set('selectedIndex', 22)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 16.88,
   "yaw": 113.3,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0_HS_0_0_0_map.gif",
      "width": 16,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": 0.65,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle Door 02"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5143E488_726A_59AC_41C5_909789790E29",
   "pitch": 0.65,
   "yaw": 113.3,
   "hfov": 16.88,
   "distance": 100
  }
 ],
 "id": "overlay_6DECA1FF_726A_DB65_41BE_CD184B7432C7",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8, this.camera_570B836B_725A_7F6C_41A7_E8A1C211C6FF); this.mainPlayList.set('selectedIndex', 28)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "maps": [
  {
   "hfov": 28.28,
   "yaw": 8.38,
   "image": {
    "class": "ImageResource",
    "levels": [
     {
      "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_1_HS_0_0_0_map.gif",
      "width": 39,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ]
   },
   "pitch": -22.61,
   "class": "HotspotPanoramaOverlayMap"
  }
 ],
 "rollOverDisplay": false,
 "data": {
  "label": "Circle 03b"
 },
 "useHandCursor": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_5142648D_726A_59A5_41D7_CC7AA78FACFD",
   "pitch": -22.61,
   "yaw": 8.38,
   "hfov": 28.28,
   "distance": 100
  }
 ],
 "id": "overlay_517572F3_726A_797C_41AC_6553F5DDDA34",
 "enabledInCardboard": true,
 "class": "HotspotPanoramaOverlay"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_1_HS_0_0.png",
   "width": 780,
   "height": 1170,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5142C48D_726A_59A5_41D5_E736D68C59BC",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5142248D_726A_59A5_41C5_9F212CD4EE7C",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6D4677BA_7266_47EC_41CC_CB490BC330A8_1_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5142048D_726A_59A5_418D_0E09CAC7FD6B",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5143548D_726A_59A5_41D8_817EC27741F8",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBB2C51_725A_48BD_41D7_3D955066F38C_0_HS_1_0.png",
   "width": 780,
   "height": 1170,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5142A48D_726A_59A5_418F_3F3588F14E00",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6274D3A3_7215_DF81_41DB_14EE017ACD37",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D23FB22_725B_C89F_41C1_9C4C39FC1F91",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D239B22_725B_C89F_41D9_BE5013D279EE",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7EFDB55D_720C_D880_41D4_B8BE50D253DA_0_HS_3_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D233B22_725B_C89F_419F_DDEE1D00CD04",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6CE97D_726A_4B64_41C8_DCFAA5775229",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB47E8B_7259_C9AC_41D9_74BE57EB1E2D_0_HS_3_0.png",
   "width": 780,
   "height": 1170,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51463488_726A_59AC_41C9_20016EFAA4EA",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_1_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6B197D_726A_4B64_41B3_668566D5CA30",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_1_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6B497D_726A_4B64_41CC_B44EAF87379B",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_1_HS_2_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6BB97D_726A_4B64_41D8_FC6F6DACF018",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB754CE_7259_D9A7_41D0_3FD76395CAB6_0_HS_3_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_59A2575C_7266_58AB_41D1_EB111019DFA1",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6F397D_726A_4B64_41D6_6045975FD17E",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6F997D_726A_4B64_41C6_BA733DA44192",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6FE97D_726A_4B64_41BB_E094B69F0F89",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_3_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6C597D_726A_4B64_4184_382A9D8CED26",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBC4752_7259_D8BF_41D3_E9142BB9137F_1_HS_4_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6C897D_726A_4B64_41A4_724D31DA6344",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D245B2C_725B_C8EB_41B7_7FDCB79085A0",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6229BE2B_7235_4881_41A0_AD917530F367_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D25EB2C_725B_C8EB_41BA_7EF13C9B1EC2",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5144E488_726A_59AC_41CA_6801162823FE",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5144C488_726A_59AC_41D4_0665D2E1029F",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51442488_726A_59AC_41B9_89688D37F4D1",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_3_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5144C488_726A_59AC_41D3_D14E0A3FDABA",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBBB9E2_725A_4B9C_41D6_7CD5E6226ED8_0_HS_4_0.png",
   "width": 780,
   "height": 1170,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51441488_726A_59AC_41D3_214540A3FC0F",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D264B2C_725B_C8EB_41CF_12C86F1132E8",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D27EB2C_725B_C8EB_41A9_B560BC7E1650",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_629A4E97_720C_C980_41CE_BB64AC5A8636_1_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D27BB2C_725B_C8EB_41D1_39CAFF080D66",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5144B488_726A_59AC_41C7_564BF34B4BE3",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB8E2F2_725A_597C_41D6_BEE1E8C1CF0C_0_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51449488_726A_59AC_41A3_AAA253C239FD",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB8FC30_7259_C8FC_41DA_4D55F46B554F_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51452488_726A_59AC_41D9_E4855ABA8C42",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D252B2C_725B_C8EB_4188_55C211C88E92",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_608A6E39_723D_4880_41B0_BD2E040B6489_0_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6E397D_726A_4B64_41CF_A87BD5784352",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D258B2C_725B_C8EB_41D2_1D10C1D8FB12",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_62DE63A5_7237_3F81_4190_C20F19E0CF25_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D255B2C_725B_C8EB_41C0_0368D5982E78",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7CD242CE_721F_3980_41D5_B480FF2B9800",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CAD50C1_7217_5980_41D7_0A4C6E9DC284_0_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7CD282CE_721F_3980_41D1_037808BBA692",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51433488_726A_59AC_41D0_0B28719FE613",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51431488_726A_59AC_41CE_E88CBB05CA5C",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB89584_725A_5B9B_41C2_43674DC79407_0_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51437488_726A_59AC_41BE_D91FB2AE1D8E",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_627B03A3_7215_DF81_41D2_368E70DAE560",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_627BF3A3_7215_DF81_41CF_6612EE30724B",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7DB7B07E_7214_D883_41D5_874846F792AF_0_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D203B22_725B_C89F_41CE_64045DD9FC41",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_62E5BEFD_7237_C981_41CA_28F9DDEE9F4F_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7DDADB2C_725B_C8EB_41C0_EE3BE13D6A05",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_1_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6E797D_726A_4B64_41A8_A9D67C1AF0A2",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6256A04D_7259_D8A5_41D8_419ECB03CD82_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6ED97D_726A_4B64_41BF_E91FC99945E4",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB63328_725A_38EC_41B7_001CCEF4D047_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51450488_726A_59AC_41AE_196E51BBEE77",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51447488_726A_59AC_41C8_CF787C5399F6",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51445488_726A_59AC_41D1_695B5C6563F8",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB7B168_725A_7B6C_41B0_6662F43BDB40_0_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5143A488_726A_59AC_41D7_62011A04688A",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D275B2C_725B_C8EB_4108_A76BED776C00",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D24EB2C_725B_C8EB_41D2_461B6639D8D3",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_62FD3A83_7233_4980_41D6_3B9260980532_1_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D248B2C_725B_C8EB_41D0_2B2A96E04FA2",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7DDA7B2C_725B_C8EB_41C3_0714FD4AA8A3",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_636DC44B_7235_5880_41C4_25D4FF9129E7_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7DDA1B2C_725B_C8EB_41D9_D1F92FBB4418",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CBAD7EA_725A_476C_41D1_5B05E5569F28_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51438488_726A_59AC_41DC_00B10470D3DE",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6DB97D_726A_4B64_41B3_2CC074A960AA",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB5E629_7259_F8EC_41B8_B8634A6B9E4B_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6A297D_726A_4B64_41BE_26BA469E472A",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB51D70_7259_CB7C_41D6_7550345B1BD8_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_6B6A897D_726A_4B64_41CB_C0B160FDC4FE",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB26B02_725A_489F_41D5_AC231FFE5342_0_HS_1_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_51B2119A_7266_DBAC_417E_777EDB5110A1",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB40444_725A_38A4_41D1_1EBD0288CFBC_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5142F48D_726A_59A5_41DA_49B3E1080DE6",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7CD2C2CE_721F_3980_41D4_2F209C339196",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_1_HS_1_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7CD302CE_721F_3980_41D2_5C8C6AB621AE",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7D874237_721D_3880_41C7_BE57CE4D10F2_0_HS_2_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_7D268B2C_725B_C8EB_41CB_C734E9820DF8",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7CB99EEC_725A_4964_41D4_A6CBB3F637B3_0_HS_0_0.png",
   "width": 800,
   "height": 1200,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5143E488_726A_59AC_41C5_909789790E29",
 "colCount": 4,
 "class": "AnimatedImageResource"
},
{
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_6F89DED2_7266_49BF_41D6_B3324159A583_1_HS_0_0.png",
   "width": 1080,
   "height": 660,
   "class": "ImageResourceLevel"
  }
 ],
 "frameCount": 24,
 "rowCount": 6,
 "id": "AnimatedImageResource_5142648D_726A_59A5_41D7_CC7AA78FACFD",
 "colCount": 4,
 "class": "AnimatedImageResource"
}],
 "horizontalAlign": "left",
 "mouseWheelEnabled": true,
 "paddingTop": 0,
 "borderRadius": 0,
 "scrollBarVisible": "rollOver",
 "shadow": false,
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "propagateClick": false,
 "vrPolyfillScale": 0.5,
 "layout": "absolute"
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
