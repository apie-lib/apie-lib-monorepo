<?php
namespace Apie\Tests\OauthServer\Pkce;

use Apie\OauthServer\Pkce\PkceVerifier;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

class PkceVerifierTest extends TestCase
{
    // example of RFC 7636 appendix B
    private const VERIFIER = 'dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk';
    private const CHALLENGE = 'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM';

    #[Test]
    public function it_creates_and_verifies_s256_challenges(): void
    {
        $this->assertSame(self::CHALLENGE, PkceVerifier::createChallenge(self::VERIFIER));
        $this->assertTrue(PkceVerifier::verify(self::VERIFIER, self::CHALLENGE));
        $this->assertFalse(PkceVerifier::verify(str_repeat('a', 43), self::CHALLENGE));
        $this->assertFalse(PkceVerifier::verify('too-short', PkceVerifier::createChallenge('too-short')));
    }

    #[Test]
    public function it_validates_challenge_format(): void
    {
        $this->assertTrue(PkceVerifier::isValidChallenge(self::CHALLENGE));
        $this->assertFalse(PkceVerifier::isValidChallenge('abc'));
        $this->assertFalse(PkceVerifier::isValidChallenge(self::CHALLENGE . '='));
    }
}
