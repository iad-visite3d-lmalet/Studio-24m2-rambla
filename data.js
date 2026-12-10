var APP_DATA = {
  "scenes": [
    {
      "id": "0-entree",
      "name": "Entrée",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.492256510455152,
        "pitch": 0.1570796326794898,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.1309733552923258,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "1-salle-de-bain"
        },
        {
          "yaw": 1.5315264186250244,
          "pitch": 0.3534291735288519,
          "rotation": 0,
          "target": "2-chambre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-salle-de-bain",
      "name": "Salle de bain",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.942477796076938,
        "pitch": 0.039269908169872275,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.9634954084936207,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "0-entree"
        },
        {
          "yaw": 1.2173671532660446,
          "pitch": 0.942477796076938,
          "rotation": 0,
          "target": "2-chambre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-chambre",
      "name": "Chambre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 1.9634954084936207,
        "pitch": 0.0785398163397449,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.2173671532660446,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "1-salle-de-bain"
        },
        {
          "yaw": 0.844303025652257,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "0-entree"
        },
        {
          "yaw": 2.3365595361074085,
          "pitch": 0.6283185307179585,
          "rotation": 0,
          "target": "3-salon"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-salon",
      "name": "Salon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.31415926535897926,
        "pitch": 0.1570796326794898,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.8064157758141308,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "2-chambre"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Studio 24m² Rambla",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
