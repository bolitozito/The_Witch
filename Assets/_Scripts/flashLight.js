#pragma strict

var flashlightLightSource : Light;
var lightOn : boolean = true;

var maxBatteryLife : float = 120;
var lightDrain : float = 1;
private var batteryLife : float;
private var batteryPercent : float = 1;
private var percentStyle : GUIStyle;

var pos : Vector2 = new Vector2(20, 40);
var size : Vector2 = new Vector2(80, 40);
var progressBarEmpty : Texture2D;
var progressBarFull : Texture2D;

var soundTurnOn : AudioClip;
var soundTurnOff : AudioClip;

function Start()
{
	batteryLife = maxBatteryLife;
	flashlightLightSource = GetComponent(Light);
}

function Update()
{
	if(lightOn)
	{
		batteryLife -= Time.deltaTime * lightDrain;
	}

	if(batteryLife <= 0)
	{
		batteryLife = 0;
		lightOn = false;
		flashlightLightSource.enabled = false;
	}

	batteryPercent = batteryLife / maxBatteryLife;

	if(lightOn)
	{
		if(batteryPercent > 0.75)
		{
			flashlightLightSource.intensity = 8;
		}
		else if(batteryPercent > 0.5)
		{
			flashlightLightSource.intensity = 6;
		}
		else if(batteryPercent > 0.25)
		{
			flashlightLightSource.intensity = 4;
		}
		else
		{
			flashlightLightSource.intensity = 2;
		}
	}

	if(Input.GetKeyUp(KeyCode.F) && batteryLife > 0)
	{
		lightOn = !lightOn;
		flashlightLightSource.enabled = lightOn;
		toggleFlashlightSFX();
	}
}

function Recharge(seconds : float)
{
	batteryLife = Mathf.Min(batteryLife + seconds, maxBatteryLife);
}

function OnGUI()
{
	GUI.BeginGroup(new Rect(pos.x, pos.y, size.x, size.y));
	GUI.Box(new Rect(0, 0, size.x, size.y), progressBarEmpty);
	GUI.BeginGroup(new Rect(0, 0, size.x * batteryPercent, size.y));
	GUI.Box(new Rect(0, 0, size.x, size.y), progressBarFull);
	GUI.EndGroup();
	GUI.EndGroup();

	if(percentStyle == null)
	{
		percentStyle = new GUIStyle(GUI.skin.label);
		percentStyle.fontSize = 18;
		percentStyle.fontStyle = FontStyle.Bold;
		percentStyle.alignment = TextAnchor.MiddleCenter;
	}

	var texto : String = Mathf.Round(batteryPercent * 100).ToString() + "%";
	percentStyle.normal.textColor = Color.black;
	GUI.Label(new Rect(pos.x + 1, pos.y + 1, size.x, size.y), texto, percentStyle);
	percentStyle.normal.textColor = Color.white;
	GUI.Label(new Rect(pos.x, pos.y, size.x, size.y), texto, percentStyle);
}

function toggleFlashlightSFX()
{
	if(lightOn)
	{
		GetComponent.<AudioSource>().clip = soundTurnOn;
	}
	else
	{
		GetComponent.<AudioSource>().clip = soundTurnOff;
	}
	GetComponent.<AudioSource>().Play();
}

@script RequireComponent(AudioSource)