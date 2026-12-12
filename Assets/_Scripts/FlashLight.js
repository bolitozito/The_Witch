#pragma strict

var flashlightLightSource : Light;
var lightOn : boolean = true;

var soundTurnOn : AudioClip;
var soundTurnOff : AudioClip;

function Start()
{
	flashlightLightSource = GetComponent(Light);
}

function Update()
{
	if(Input.GetKeyUp(KeyCode.F))
	{
		lightOn = !lightOn;
		flashlightLightSource.enabled = lightOn;
		toggleFlashlightSFX();
	}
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