"""Baut den Siri-Kurzbefehl „Einkaufszettel“ als unsignierte Datei.

Aufruf:                   python3 bauen.py <Vorname> <roh.shortcut>
Auf einem Mac signieren:  shortcuts sign --mode anyone --input <roh.shortcut> --output Einkaufszettel.shortcut
Der Dateiname wird zum Namen des Kurzbefehls. Die Datei enthält keinen Schlüssel:
Die Adresse fragt das Gerät beim Hinzufügen ab.
Der Vorname steht fest im Text. Mit zwei Variablen darin stürzt der Editor auf dem Mac ab
(https://github.com/electrikmilk/cherri/issues/185), deshalb gibt es eine Datei pro Person.
"""
import json, plistlib, sys

name, target = sys.argv[1:]

ASK, TEXT, URL = ("6B0E5C1A-3F27-4D0B-9C55-1F2A7E84D310", "E91C3B50-7A6D-4F82-8D14-C0B7F2695E3D",
                  "3D7F82E6-15CB-49A0-A3E8-7B4C60D9F125")

def output(uuid, name):
    return {"OutputUUID": uuid, "OutputName": name, "Type": "ActionOutput"}

def text(*parts):
    """Text mit eingesetzten Variablen. Shortcuts zählt Positionen in UTF-16."""
    s, at = "", {}
    for p in parts:
        if isinstance(p, dict):
            at[f"{{{len(s.encode('utf-16-le')) // 2}, 1}}"] = p
            s += "\ufffc"
        else:
            s += p
    return {"Value": {"string": s, "attachmentsByRange": at}, "WFSerializationType": "WFTextTokenString"}

def action(kind, **params):
    return {"WFWorkflowActionIdentifier": f"is.workflow.actions.{kind}", "WFWorkflowActionParameters": params}

actions = [
    action("ask", UUID=ASK, WFAskActionPrompt="Was fehlt?", WFInputType="Text"),
    action("gettext", UUID=TEXT, WFTextActionText=text(
        '{"fields":{\n"done":{"booleanValue":false},\n"by":{"stringValue":', json.dumps(name, ensure_ascii=False),
        '},\n"text":{"stringValue":\n"', output(ASK, "Nach Eingabe fragen"), '"\n}}}')),
    action("url", UUID=URL, WFURLActionURL=""),
    action("downloadurl", UUID="58A1E3D7-C24F-4E6B-90BD-2D86F1A7C354", WFURL=text(output(URL, "URL")),
           Advanced=True, ShowHeaders=False, WFHTTPMethod="POST", WFHTTPBodyType="File",
           WFRequestVariable={"Value": output(TEXT, "Text"), "WFSerializationType": "WFTextTokenAttachment"}),
]

def question(index, key, text, default=""):
    return {"ActionIndex": index, "Category": "Parameter", "ParameterKey": key, "Text": text, "DefaultValue": default}

shortcut = {
    "WFWorkflowName": "Einkaufszettel",
    "WFWorkflowActions": actions,
    "WFWorkflowImportQuestions": [
        question(2, "WFURLActionURL", "Setze hier eure Adresse ein. Du bekommst sie in der App „Wir zwei“ unter Mehr › Einkaufszettel mit Siri mit „Adresse kopieren“."),
    ],
    "WFWorkflowClientVersion": "2700.0.4",
    "WFWorkflowMinimumClientVersion": 900,
    "WFWorkflowMinimumClientVersionString": "900",
    "WFWorkflowHasOutputFallback": False,
    "WFWorkflowHasShortcutInputVariables": False,
    "WFWorkflowIcon": {"WFWorkflowIconStartColor": 4282601983, "WFWorkflowIconGlyphNumber": 59771},
    "WFWorkflowInputContentItemClasses": [],
    "WFWorkflowOutputContentItemClasses": [],
    "WFWorkflowTypes": [],
}

with open(target, "wb") as f:
    plistlib.dump(shortcut, f, fmt=plistlib.FMT_XML)
