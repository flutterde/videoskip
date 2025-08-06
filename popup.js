document.getElementById("scan").addEventListener("click", async () => {
	const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
	chrome.scripting.executeScript({
	  target: { tabId: tab.id },
	  function: () => {
		const videos = document.querySelectorAll("video");
		let result = "";
		videos.forEach((v, i) => {
		  result += `Video ${i + 1}: ${v.currentSrc || v.src || "No src"}\n`;
		});
		return result || "No <video> tags found.";
	  },
	}, (results) => {
	  const output = document.getElementById("output");
	  output.textContent = results[0].result;
	});
  });
  