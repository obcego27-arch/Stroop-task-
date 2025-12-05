// Define study
const study = lab.util.fromObject({
  "title": "root",
  "type": "lab.flow.Sequence",
  "parameters": {},
  "plugins": [
    {
      "type": "lab.plugins.Metadata",
      "path": undefined
    },
    {
      "type": "lab.plugins.PostMessage",
      "path": undefined
    }
  ],
  "metadata": {
    "title": "Stroop task",
    "description": "",
    "repository": "",
    "contributors": ""
  },
  "files": {},
  "responses": {},
  "content": [
    {
      "type": "lab.html.Screen",
      "files": {},
      "responses": {
        "keypress(Space)": "continue"
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Screen",
      "content": "\u003Cheader\u003E\n\u003Ch1\u003EWelcome to our study!\u003C\u002Fh1\u003E\n\u003C\u002Fheader\u003E \n\u003Cmain\u003E\n  \u003Cp\u003E In the following task, please indicate the color of the word shown on screen\u003C\u002Fp\u003E\n  \u003Cp\u003E The word itself is not important, you can ignore it. \u003C\u002Fp\u003E \n  \u003Cp\u003E Please respond using the keys: \u003Ckbd\u003Er\u003C\u002Fkbd\u003E for red, \u003Ckbd\u003Eb\u003C\u002Fkbd\u003E for blue, \u003Ckbd\u003Eg\u003C\u002Fkbd\u003E for green and \u003Ckbd\u003Eo\u003C\u002Fkbd\u003E for orange.\u003C\u002Fp\u003E\n\u003C\u002Fmain\u003E \n\u003Cfooter\u003E\nPlease press the space button to continue\n\u003C\u002Ffooter\u003E\n "
    },
    {
      "type": "lab.flow.Loop",
      "templateParameters": [
        {
          "word": "red",
          "color": "blue"
        },
        {
          "word": "blue",
          "color": "green"
        },
        {
          "word": "green",
          "color": "orange"
        },
        {
          "word": "orange",
          "color": "red"
        },
        {
          "word": "blue",
          "color": "orange"
        },
        {
          "word": "red",
          "color": "green"
        },
        {
          "word": "blue",
          "color": "red"
        },
        {
          "word": "red",
          "color": "green"
        },
        {
          "word": "green",
          "color": "orange"
        },
        {
          "word": "orange",
          "color": "red"
        },
        {
          "word": "blue",
          "color": "green"
        }
      ],
      "sample": {
        "mode": "draw-shuffle"
      },
      "files": {},
      "responses": {
        "": ""
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Stroop task",
      "shuffleGroups": [],
      "template": {
        "type": "lab.flow.Sequence",
        "files": {},
        "responses": {
          "": ""
        },
        "parameters": {},
        "messageHandlers": {},
        "title": "Trial",
        "content": [
          {
            "type": "lab.canvas.Screen",
            "content": [
              {
                "type": "i-text",
                "left": 0,
                "top": 0,
                "angle": 0,
                "width": 14.6,
                "height": 28.25,
                "stroke": null,
                "strokeWidth": 1,
                "fill": "black",
                "text": "+",
                "fontStyle": "normal",
                "fontWeight": "normal",
                "fontSize": "25",
                "fontFamily": "sans-serif",
                "lineHeight": 1.16,
                "textAlign": "center"
              }
            ],
            "viewport": [
              800,
              600
            ],
            "files": {},
            "responses": {
              "": ""
            },
            "parameters": {},
            "messageHandlers": {},
            "title": "fixation cross",
            "timeout": "500"
          },
          {
            "type": "lab.html.Screen",
            "files": {},
            "responses": {
              "keypress(r)": "red",
              "keypress(o)": "orange",
              "keypress(b)": "blue",
              "keypress(g)": "green"
            },
            "parameters": {},
            "messageHandlers": {},
            "title": "Stimulus",
            "content": "\u003Cmain style=\"display: flex; justify-content: center; align-items: center; height: 100vh; width: 100vw; margin: 0;\"\u003E\n  \u003Cdiv style=\"font-family: sans-serif; font-weight: bold; font-size: 4rem; color: ${parameters.color}; text-align: center;\"\u003E\n    ${parameters.word}\n  \u003C\u002Fdiv\u003E\n\u003C\u002Fmain\u003E\n",
            "correctResponse": "${ parameters.color }"
          },
          {
            "type": "lab.canvas.Screen",
            "content": [
              {
                "type": "i-text",
                "left": 0,
                "top": 0,
                "angle": 0,
                "width": 779.24,
                "height": 28.25,
                "stroke": null,
                "strokeWidth": 1,
                "fill": "black",
                "text": "${ state.correct === true ? \"Well done\" :  \"Please respond accurately\" }",
                "fontStyle": "normal",
                "fontWeight": "normal",
                "fontSize": "25",
                "fontFamily": "sans-serif",
                "lineHeight": 1.16,
                "textAlign": "center"
              }
            ],
            "viewport": [
              800,
              600
            ],
            "files": {},
            "responses": {
              "": ""
            },
            "parameters": {},
            "messageHandlers": {},
            "title": "Inter-stimulus interval",
            "timeout": "1000",
            "tardy": true
          }
        ]
      }
    },
    {
      "type": "lab.canvas.Screen",
      "content": [
        {
          "type": "i-text",
          "left": 0,
          "top": 0,
          "angle": 0,
          "width": 213.36,
          "height": 36.16,
          "stroke": null,
          "strokeWidth": 1,
          "fill": "black",
          "text": "THANK YOU!!!",
          "fontStyle": "normal",
          "fontWeight": "normal",
          "fontSize": 32,
          "fontFamily": "sans-serif",
          "lineHeight": 1.16,
          "textAlign": "center"
        }
      ],
      "viewport": [
        800,
        600
      ],
      "files": {},
      "responses": {
        "keypress(q)": "continue"
      },
      "parameters": {},
      "messageHandlers": {},
      "title": "Thanks"
    }
  ]
})

// Let's go!
study.run()