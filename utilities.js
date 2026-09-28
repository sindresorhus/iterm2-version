import process from 'node:process';
import {queryXTVERSIONSync} from 'terminal-query';

export const extractVersion = string => typeof string === 'string' ? string.trim().match(/iTerm2 (?<version>[\d.]+)/v)?.[1] : undefined;

const getWriteStream = () => {
	if (process.stdout.isTTY) {
		return process.stdout;
	}

	return process.stderr.isTTY ? process.stderr : undefined;
};

export const getVersionFromTerminal = timeoutMilliseconds => {
	const stdout = getWriteStream();
	return stdout ? extractVersion(queryXTVERSIONSync({timeoutMilliseconds, stdout})) : undefined;
};
