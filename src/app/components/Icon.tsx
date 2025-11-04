'use client'

import React from 'react'
import { Image } from '@heroui/react'
import projectImage from '@/public/icons/project.svg'
import projectActiveImage from '@/public/icons/project-active.svg'
import assetsImage from '@/public/icons/assets.svg'
import assetsActiveImage from '@/public/icons/assets-active.svg'
import teamImage from '@/public/icons/team.svg'
import teamActiveImage from '@/public/icons/team-active.svg'
import aiActiveImage from '@/public/icons/ai-active.svg'
import aiImage from '@/public/icons/ai.svg'
import statisticsImage from '@/public/icons/statistics.svg'
import statisticsActiveImage from '@/public/icons/statistics-active.svg'
import settingsImage from '@/public/icons/settings.svg'
import settingsActiveImage from '@/public/icons/settings-active.svg'
import filterImage from '@/public/icons/filter.svg'
import HomeImage from '@/public/icons/home.svg'
import HomeActiveImage from '@/public/icons/home-active.svg'
import ClientImage from '@/public/icons/client.svg'
import ClientActiveImage from '@/public/icons/client-active.svg'
import UsersImage from '@/public/icons/users.svg'
import UsersActiveImage from '@/public/icons/users-active.svg'
import ShopImage from '@/public/icons/shop.svg'
import ShopActiveImage from '@/public/icons/shop-active.svg'
import PlugImage from '@/public/icons/plug.svg'
import PlugActiveImage from '@/public/icons/plug-active.svg'
import WorldImage from '@/public/icons/world.svg'
import WorldActiveImage from '@/public/icons/world-active.svg'
import BitcoinImage from '@/public/icons/bitcoin.svg'
import BitcoinActiveImage from '@/public/icons/bitcoin-active.svg'
import FolderImage from '@/public/icons/folder.svg'
import FolderActiveImage from '@/public/icons/folder-active.svg'
import AppStoreImage from '@/public/icons/appstore.svg'
import AppStoreActiveImage from '@/public/icons/appstore-active.svg'
import AddTokenImage from '@/public/icons/add-token.svg'
import LanguageImage from '@/public/icons/language.svg'
import LogoutImage from '@/public/icons/logout.svg'
import GoogleImage from '@/public/icons/google.png'
import GithubImage from '@/public/icons/github.png'
import LinkedinImage from '@/public/icons/linkedin.png'
import FacebookImage from '@/public/icons/facebook.png'
import TrustwalletImage from '@/public/icons/trustwallet.png'
import EyeFilledImage from '@/public/icons/eye-filled.svg'
import EyeSlashFilledImage from '@/public/icons/eye-slash-filled.svg'
import MailImage from '@/public/icons/mail.svg'
import LockImage from '@/public/icons/lock.svg'
import FileDevImage from '@/public/icons/file-dev.svg'
import TextImage from '@/public/icons/text.svg'
import DocumentImage from '@/public/icons/document.svg'
import LinkImage from '@/public/icons/link.svg'
import TextActiveImage from '@/public/icons/text-active.svg'
import DocumentActiveImage from '@/public/icons/document-active.svg'
import LinkActiveImage from '@/public/icons/link-active.svg'
import FaddImage from '@/public/icons/fadd.svg'
import MicImage from '@/public/icons/mic.svg'
import ConfigurationToolsImage from '@/public/icons/configurationtools.svg'
import SendImage from '@/public/icons/send.svg'

export const TextIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={TextImage.src} alt='Text' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const TextActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={TextActiveImage.src} alt='Text' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const DocumentIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={DocumentImage.src} alt='Document' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const DocumentActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={DocumentActiveImage.src} alt='Document' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const LinkIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={LinkImage.src} alt='Link' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const LinkActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={LinkActiveImage.src} alt='Link' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const FaddIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={FaddImage.src} alt='Fadd' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const MicIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={MicImage.src} alt='Mic' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ConfigurationToolsIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={ConfigurationToolsImage.src} alt='Configuration Tools' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const SendIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={SendImage.src} alt='Send' width={width} height={height} className='mx-auto' radius='none' />
    );
};


export const FileDevIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={FileDevImage.src} alt='File Dev' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const HomeIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={HomeImage.src} alt='Home' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const HomeActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={HomeActiveImage.src} alt='Home' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ClientIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={ClientImage.src} alt='Client' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ClientActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={ClientActiveImage.src} alt='Client' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const UsersIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={UsersImage.src} alt='Users' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const UsersActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={UsersActiveImage.src} alt='Users' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ShopIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={ShopImage.src} alt='Shop' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ShopActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={ShopActiveImage.src} alt='Shop' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const PlugIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={PlugImage.src} alt='Plug' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const PlugActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={PlugActiveImage.src} alt='Plug' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const FolderIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={FolderImage.src} alt='Folder' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const FolderActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={FolderActiveImage.src} alt='Folder' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const AppStoreIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={AppStoreImage.src} alt='App Store' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const AppStoreActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={AppStoreActiveImage.src} alt='App Store' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const AddTokenIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={AddTokenImage.src} alt='Add Token' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const LanguageIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={LanguageImage.src} alt='Language' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const LogoutIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={LogoutImage.src} alt='Logout' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const GoogleIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={GoogleImage.src} alt='Google' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const GithubIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={GithubImage.src} alt='Github' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const LinkedinIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={LinkedinImage.src} alt='Linkedin' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const FacebookIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={FacebookImage.src} alt='Facebook' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const TrustwalletIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={TrustwalletImage.src} alt='Trustwallet' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const EyeFilledIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={EyeFilledImage.src} alt='Eye Filled' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const EyeSlashFilledIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={EyeSlashFilledImage.src} alt='Eye Slash Filled' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const MailIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={MailImage.src} alt='Mail' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const LockIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={LockImage.src} alt='Lock' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const WorldIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={WorldImage.src} alt='World' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const WorldActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={WorldActiveImage.src} alt='World' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const BitcoinIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={BitcoinImage.src} alt='Bitcoin' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const BitcoinActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={BitcoinActiveImage.src} alt='Bitcoin' width={width} height={height} className='mx-auto' radius='none' />
    );
};


export const FilterIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={filterImage.src} alt='Filter' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ProjectIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={projectImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const ProjectActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={projectActiveImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}

export const AIIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={aiImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}


export const AIActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={aiActiveImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}


export const TeamIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={teamImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    );
};

export const TeamActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={teamActiveImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}

export const StatisticsIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={statisticsImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}


export const StatisticsActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={statisticsActiveImage.src} alt='Volume Analysis' width={width} height={height} className='mx-auto' radius='none' />
    )
}

export const SettingIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={settingsImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}


export const SettingActiveIcon = () => {
    return (
        <Image src={settingsActiveImage.src} alt='Projects Settings' width={28} height={28} className='mx-auto' radius='none' />
    )
}

export const AssetsIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={assetsImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}


export const AssetsActiveIcon = ({ width, height }: { width: number, height: number }) => {
    return (
        <Image src={assetsActiveImage.src} alt='Projects List' width={width} height={height} className='mx-auto' radius='none' />
    )
}



